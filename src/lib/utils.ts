import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export const EXCHANGE_RATES: Record<string, number> = {
  USD: 1 / 16000,
  EUR: 1 / 17500,
  SGD: 1 / 12000,
  GBP: 1 / 20500,
  AUD: 1 / 10500,
  JPY: 1 / 105,
};

export function formatApproximateUSD(amountIDR: number): string {
  const converted = amountIDR * EXCHANGE_RATES.USD;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(converted);
}

export function formatDualCurrency(amountIDR: number, targetCurrency: string = "USD"): string {
  const primary = formatCurrency(amountIDR);
  const rate = EXCHANGE_RATES[targetCurrency] || EXCHANGE_RATES.USD;
  const converted = amountIDR * rate;
  const international = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: targetCurrency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(converted);
  return `${primary} (~${international})`;
}

