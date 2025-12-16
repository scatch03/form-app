import { z } from "zod";

export const step2Schema = z
  .object({
    country: z.string().min(1, "Оберіть країну"),
    city: z.string().min(2, "Мінімум 2 символи"),
    street: z.string().min(1, "Обов'язкове поле"),
    building: z.string().min(1, "Обов'язкове поле"),
    apartment: z.string().optional().or(z.literal("")),
    postalCode: z.string().min(1, "Поштовий індекс обов'язковий"),
  })
  .superRefine((data, ctx) => {
    const { country, postalCode } = data;
    const trimmed = postalCode.trim();

    if (country === "UA") {
      if (!/^\d{5}$/.test(trimmed)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["postalCode"],
          message: "Для України формат: 5 цифр (наприклад 12345)",
        });
      }
    } else if (country === "US") {
      if (!/^(\d{5}|\d{5}-\d{4})$/.test(trimmed)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["postalCode"],
          message: "Для США: 12345 або 12345-6789",
        });
      }
    }
  });
