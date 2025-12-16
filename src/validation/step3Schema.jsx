import { z } from "zod";

const TODAY = new Date();

const isValidDate = (str) => {
  const d = new Date(str);
  return !Number.isNaN(d.getTime());
};

const getAge = (birthDateStr) => {
  const d = new Date(birthDateStr);
  let age = TODAY.getFullYear() - d.getFullYear();
  const m = TODAY.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && TODAY.getDate() < d.getDate())) {
    age--;
  }
  return age;
};

export const step3Schema = z
  .object({
    phone: z
      .string()
      .min(1, "Телефон обов'язковий")
      .refine(
        (val) =>
          /^(\+?[0-9]{7,15})$/.test(val) ||
          /^\+380\d{9}$/.test(val),
        {
          message:
            "Введіть коректний номер (наприклад +380XXXXXXXXX або міжнародний формат)",
        }
      ),
    birthDate: z
      .string()
      .min(1, "Дата народження обов'язкова")
      .refine(isValidDate, { message: "Некоректна дата" })
      .refine((date) => {
        const age = getAge(date);
        return age >= 18 && age <= 100;
      }, "Вік має бути від 18 до 100 років"),
    gender: z.enum(["male", "female", "other"], {
      errorMap: () => ({ message: "Оберіть стать" }),
    }),
    avatar: z.any().optional().nullable(),
    bio: z.string().max(500, "Максимум 500 символів").optional(),
  })
  .superRefine((data, ctx) => {
    const file = data.avatar instanceof File ? data.avatar : null;
    if (file) {
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!allowedTypes.includes(file.type)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["avatar"],
          message: "Підтримуються тільки JPG, PNG, WebP",
        });
      }
      const maxSize = 2 * 1024 * 1024; // 2MB
      if (file.size > maxSize) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["avatar"],
          message: "Максимальний розмір файлу 2MB",
        });
      }
    }
  });
