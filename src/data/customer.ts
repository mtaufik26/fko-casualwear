import { Customer, Address } from "@/types";

export const demoAddress: Address = {
  id: "addr-demo-01",
  label: "Rumah",
  recipientName: "Demo Shopper",
  phone: "+6281234567890",
  street: "Jl. Senopati No. 42, RT 02 / RW 05",
  district: "Kebayoran Baru",
  city: "Jakarta Selatan",
  province: "DKI Jakarta",
  postalCode: "12190",
  country: "ID",
  notes: "Pagar warna abu-abu gelap, titipkan ke petugas keamanan jika tidak ada orang di rumah.",
};

export const demoCustomer: Customer = {
  id: "cust-demo-01",
  displayName: "Demo Shopper",
  email: "demo@example.com",
  addressIds: [demoAddress.id],
  defaultAddressId: demoAddress.id,
  language: "id",
};

