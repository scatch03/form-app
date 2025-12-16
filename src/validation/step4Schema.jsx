import { z } from "zod";

export const step4Schema = z.object({
  acceptTerms: z.literal(true, {
    errorMap: () => ({ message: "Потрібно прийняти умови" }),
  }),
  subscribeNewsletter: z.boolean().optional(),
});
