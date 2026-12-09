import { z } from "zod";

export const checkoutSchema = z.object({
  recipientName: z
    .string()
    .min(2, "Nama lengkap penerima minimal 2 karakter / Recipient name must be at least 2 characters.")
    .max(100, "Nama penerima maksimal 100 karakter."),
  email: z.string().email("Format alamat email tidak valid / Invalid email format."),
  country: z
    .string()
    .min(2, "Pilih negara tujuan pengiriman / Please select destination country."),
  phone: z
    .string()
    .min(7, "Nomor telepon minimal 7 digit / Phone number must be at least 7 digits.")
    .max(20, "Nomor telepon maksimal 20 digit.")
    .regex(
      /^\+?[0-9\s\-()]{7,20}$/,
      "Format nomor telepon tidak valid. Sertakan kode negara untuk internasional (contoh: +1 555 123 4567 atau 08123456789)."
    ),
  street: z
    .string()
    .min(3, "Alamat jalan dan nomor rumah / Street address minimal 3 karakter."),
  district: z.string().optional().default(""),
  city: z
    .string()
    .min(2, "Nama kota / City minimal 2 karakter."),
  province: z
    .string()
    .min(2, "Nama provinsi, state, atau wilayah / Province or State minimal 2 karakter."),
  postalCode: z
    .string()
    .min(3, "Kode pos minimal 3 karakter.")
    .max(10, "Kode pos maksimal 10 karakter.")
    .regex(
      /^[a-zA-Z0-9\s\-]{3,10}$/,
      "Format kode pos tidak valid (contoh: 12190, 90210, SW1A 1AA)."
    ),
  shippingServiceId: z
    .string()
    .min(1, "Silakan pilih salah satu opsi pengiriman / Please select a shipping option."),
  paymentMethod: z.enum(
    ["credit_card", "paypal", "bank_transfer", "e_wallet", "qr", "cod"],
    {
      errorMap: () => ({ message: "Pilih salah satu metode pembayaran / Select a payment method." }),
    }
  ),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;


