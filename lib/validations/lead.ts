import { z } from "zod";

const categoryValues = [
  "hotel-rooms",
  "cabins",
  "hospitals",
  "schools",
  "offices",
] as const;

export const leadFormSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Enter a valid email"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .regex(/^[\d\s+\-()]{10,}$/, "Enter a valid phone number"),
  company: z.string().optional(),
  categorySlug: z
    .union([z.enum(categoryValues), z.literal("")])
    .optional(),
  message: z.string().min(10, "Tell us a little about your project"),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;
