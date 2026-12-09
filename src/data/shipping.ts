import { ShippingService } from "@/types";

export const shippingServices: ShippingService[] = [
  {
    id: "fko-demo-express",
    name: "FKO Demo Express",
    fee: 35000,
    estimate: {
      id: "1–2 hari kerja",
      en: "1–2 business days",
    },
  },
  {
    id: "fko-demo-regular",
    name: "FKO Demo Regular",
    fee: 20000,
    estimate: {
      id: "3–5 hari kerja",
      en: "3–5 business days",
    },
  },
  {
    id: "fko-demo-economy",
    name: "FKO Demo Economy",
    fee: 12000,
    estimate: {
      id: "5–8 hari kerja",
      en: "5–8 business days",
    },
  },
];

