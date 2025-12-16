import { z } from "zod";

const takenEmails = ["test@example.com", "user@domain.com"];

export const step1Schema = z
  .object({
    firstName: z
      .string()
      .min(2, "Мінімум 2 символи")
      .regex(/^[\p{L} ]+$/u, "Тільки літери та пробіли"),
    lastName: z
      .string()
      .min(2, "Мінімум 2 символи")
      .regex(/^[\p{L} ]+$/u, "Тільки літери та пробіли"),
    email: z
      .string()
      .email("Некоректний email")
      .refine((value) => !takenEmails.includes(value.toLowerCase()), {
        message: "Цей email вже використовується (mock)",
      }),
    password: z
      .string()
      .min(8, "Мінімум 8 символів")
      .regex(/[A-Z]/, "Хоча б одна велика літера")
      .regex(/[0-9]/, "Хоча б одна цифра")
      .regex(/[!@#$%^&*]/, "Хоча б один спеціальний символ (!@#$%^&*)"),
    confirmPassword: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["confirmPassword"],
        message: "Паролі мають співпадати",
      });
    }
  });
