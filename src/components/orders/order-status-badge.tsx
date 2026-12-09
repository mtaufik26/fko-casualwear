"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { OrderStatus, PaymentMethod, PaymentStatus } from "@/types";

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

const ORDER_STATUS_STYLES: Record<OrderStatus, string> = {
  pending_payment: "bg-amber-50 text-amber-800 border-amber-200",
  paid: "bg-sky-50 text-sky-800 border-sky-200",
  processing: "bg-indigo-50 text-indigo-800 border-indigo-200",
  shipped: "bg-violet-50 text-violet-800 border-violet-200",
  delivered: "bg-emerald-50 text-emerald-800 border-emerald-200",
  cancelled: "bg-neutral-100 text-neutral-600 border-neutral-300",
};

const ORDER_DOT_STYLES: Record<OrderStatus, string> = {
  pending_payment: "bg-amber-500",
  paid: "bg-sky-500",
  processing: "bg-indigo-500",
  shipped: "bg-violet-500",
  delivered: "bg-emerald-500",
  cancelled: "bg-neutral-400",
};

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const t = useTranslations("orders.statusLabels");

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-xs border text-[11px] font-semibold tracking-wide uppercase ${ORDER_STATUS_STYLES[status]}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${ORDER_DOT_STYLES[status]}`} />
      <span>{t(status)}</span>
    </span>
  );
}

interface PaymentStatusBadgeProps {
  paymentStatus: PaymentStatus;
  paymentMethod?: PaymentMethod;
}

const PAYMENT_STATUS_STYLES: Record<PaymentStatus, string> = {
  pending: "bg-fko-off-white text-fko-dark-grey border-fko-border-grey",
  paid: "bg-emerald-50 text-emerald-800 border-emerald-200",
  failed: "bg-red-50 text-red-700 border-red-200",
  refunded: "bg-sky-50 text-sky-800 border-sky-200",
  cancelled: "bg-neutral-100 text-neutral-600 border-neutral-300",
};

export function PaymentStatusBadge({
  paymentStatus,
  paymentMethod,
}: PaymentStatusBadgeProps) {
  const t = useTranslations("orders.paymentLabels");

  // BUSINESS-RULES.md §1: Special label for COD while paymentStatus === 'pending'
  const label =
    paymentMethod === "cod" && paymentStatus === "pending"
      ? t("codPending")
      : t(paymentStatus);

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-xs border text-[11px] font-medium ${PAYMENT_STATUS_STYLES[paymentStatus]}`}
    >
      {label}
    </span>
  );
}

