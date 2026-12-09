import { z } from "zod";

export const signInSchema = z.object({
  email: z.string().trim().email("invalidEmail"),
});

export type SignInFormData = z.infer<typeof signInSchema>;

export const registerSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, "nameMin")
    .max(60, "nameMax"),
  email: z.string().trim().email("invalidEmail"),
});

export type RegisterFormData = z.infer<typeof registerSchema>;

export const profileSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, "nameMin")
    .max(60, "nameMax"),
  email: z.string().trim().email("invalidEmail"),
});

export type ProfileFormData = z.infer<typeof profileSchema>;

export const addressSchema = z.object({
  label: z.string().trim().max(40, "labelMax").optional().default(""),
  recipientName: z
    .string()
    .trim()
    .min(2, "recipientMin")
    .max(60, "recipientMax"),
  country: z.string().trim().min(2, "countryRequired"),
  phone: z
    .string()
    .trim()
    .min(7, "phoneMin")
    .max(20, "phoneMax")
    .regex(/^\+?[0-9\s\-()]{7,20}$/, "phoneInvalid"),
  street: z
    .string()
    .trim()
    .min(5, "streetMin")
    .max(160, "streetMax"),
  district: z.string().trim().max(60, "districtMax").optional().default(""),
  city: z
    .string()
    .trim()
    .min(2, "cityMin")
    .max(60, "cityMax"),
  province: z
    .string()
    .trim()
    .min(2, "provinceMin")
    .max(60, "provinceMax"),
  postalCode: z
    .string()
    .trim()
    .min(3, "postalMin")
    .max(10, "postalMax")
    .regex(/^[a-zA-Z0-9\s\-]{3,10}$/, "postalInvalid"),
  notes: z.string().trim().max(200, "notesMax").optional().default(""),
});

export type AddressFormData = z.infer<typeof addressSchema>;

