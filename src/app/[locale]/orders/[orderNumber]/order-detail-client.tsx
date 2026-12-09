"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useOrders } from "@/contexts";
import { formatCurrency, formatApproximateUSD } from "@/lib/utils";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { appendQueryParams, buildOrderDetailTrail } from "@/lib/navigation";
import { useEscapeKey } from "@/lib/use-escape-key";
import {
  // TEMP DISABLED DEMO: advanceOrderStatus,
  cancelOrderTransaction,
  validateStockAvailability,
} from "@/lib/services";
import {
  getStorageItem,
  setStorageItem,
  STORAGE_KEYS,
  isStorageAvailable,
} from "@/lib/storage";
import { seedInventory, COUNTRIES } from "@/data";
import { Inventory, PaymentMethod } from "@/types";
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from "@/components/orders/order-status-badge";
import { toast } from "sonner";
import {
  ChevronLeft,
  AlertCircle,
  AlertTriangle,
  Copy,
  Check,
  Truck,
  MapPin,
  Package,
  CreditCard,
  // TEMP DISABLED DEMO: RefreshCw,
  XCircle,
  Clock,
  CheckCircle2,
  X,
} from "lucide-react";

interface OrderDetailClientProps {
  orderNumber: string;
  locale: string;
}

export function OrderDetailClient({ orderNumber, locale }: OrderDetailClientProps) {
  const t = useTranslations("orders");
  const tAccount = useTranslations("account");
  const tCommon = useTranslations("common");
  const tPayment = useTranslations("payment");
  const tConfirmation = useTranslations("confirmation");
  const searchParams = useSearchParams();
  const fromParam = searchParams.get("from");
  const ordersHref = fromParam === "contact" ? "/orders?from=contact" : "/orders";
  const isId = locale === "id";

  const { allOrders, isHydrated, saveOrder } =
    useOrders();
  // TEMP DISABLED DEMO: autoSimulate, setAutoSimulate destructured from useOrders()

  const [mounted, setMounted] = useState(false);
  const [inventory, setInventory] = useState<Inventory>(seedInventory);
  const [copiedOrder, setCopiedOrder] = useState(false);
  const [copiedTracking, setCopiedTracking] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [isMutating, setIsMutating] = useState(false);

  useEscapeKey(showCancelModal, () => setShowCancelModal(false));

  useEffect(() => {
    setMounted(true);
    setInventory(getStorageItem<Inventory>(STORAGE_KEYS.INVENTORY, seedInventory));
  }, []);

  // Multi-tab inventory sync (D-19)
  useEffect(() => {
    if (!isStorageAvailable()) return;
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.INVENTORY) {
        setInventory(getStorageItem<Inventory>(STORAGE_KEYS.INVENTORY, seedInventory));
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const order = useMemo(() => {
    return allOrders.find((o) => o.orderNumber === orderNumber);
  }, [allOrders, orderNumber]);

  const pendingStockValidation = useMemo(() => {
    if (!order || order.status !== "pending_payment") {
      return { valid: true, details: [] };
    }
    return validateStockAvailability(
      order.items.map((i) => ({ variantId: i.variantId, quantity: i.quantity })),
      inventory
    );
  }, [order, inventory]);

  const handleCopy = (text: string, type: "order" | "tracking") => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      if (type === "order") {
        setCopiedOrder(true);
        setTimeout(() => setCopiedOrder(false), 2000);
        toast.success(tConfirmation("copiedToast"));
      } else {
        setCopiedTracking(true);
        setTimeout(() => setCopiedTracking(false), 2000);
        toast.success(t("trackingCopySuccess"));
      }
    }
  };

  /* TEMP DISABLED DEMO: T6: Demo Controls Advance Status (D-03)
  const handleAdvanceStatus = () => {
    if (!order || isMutating) return;
    setIsMutating(true);
    try {
      const result = advanceOrderStatus(order);
      if (result.success) {
        saveOrder(result.data);
        toast.success(
          t("advanceSuccessToast", {
            status: t(`statusLabels.${result.data.status}`),
          })
        );
      } else {
        toast.error(result.error);
      }
    } finally {
      setIsMutating(false);
    }
  };
  */

  // T7: Cancel Order Transaction (D-05, D-08, D-19)
  const handleConfirmCancel = () => {
    if (!order || isMutating) return;
    setIsMutating(true);
    try {
      const latestInventory = getStorageItem<Inventory>(
        STORAGE_KEYS.INVENTORY,
        seedInventory
      );
      const result = cancelOrderTransaction(
        order,
        latestInventory,
        cancelReason.trim() || undefined
      );

      if (result.type === "success") {
        setStorageItem(STORAGE_KEYS.INVENTORY, result.nextInventory);
        setInventory(result.nextInventory);
        saveOrder(result.nextOrder);
        setShowCancelModal(false);
        setCancelReason("");
        toast.success(t("cancelSuccessToast"));
      } else if (result.type === "alreadyApplied") {
        saveOrder(result.nextOrder);
        setShowCancelModal(false);
        toast.info(t("cancelSuccessToast"));
      } else {
        toast.error(result.error);
      }
    } finally {
      setIsMutating(false);
    }
  };

  if (!mounted || !isHydrated) {
    return (
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6 animate-pulse">
        <div className="h-4 w-52 bg-fko-border-grey/60 rounded-xs" />
        <div className="h-28 bg-white border border-fko-border-grey rounded-xs" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 h-96 bg-white border border-fko-border-grey rounded-xs" />
          <div className="lg:col-span-5 h-96 bg-white border border-fko-border-grey rounded-xs" />
        </div>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-6 sm:space-y-5 sm:space-y-6">
        <Breadcrumb
          items={buildOrderDetailTrail(
            fromParam,
            orderNumber,
            {
              home: tCommon("home"),
              account: tAccount("title"),
              contact: tCommon("contact"),
              orders: t("title"),
            }
          )}
        />
        <div className="max-w-3xl mx-auto py-8 sm:py-12 text-center">
          <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-fko-off-white text-fko-dark-grey border border-fko-border-grey">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-medium text-fko-charcoal mb-3">
            {tConfirmation("orderNotFound")}
          </h1>
          <p className="text-fko-dark-grey text-sm max-w-md mx-auto mb-8">
            {tConfirmation("orderNotFoundDesc", { orderNumber })}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={ordersHref}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-medium rounded-xs hover:bg-black transition-colors"
            >
              {t("backToOrders")}
            </Link>
            <Link
              href="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-white text-fko-charcoal border border-fko-border-grey text-xs uppercase tracking-wider font-medium rounded-xs hover:bg-fko-off-white transition-colors"
            >
              {tConfirmation("backToCatalog")}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const formatDateTime = (iso: string) =>
    new Date(iso).toLocaleDateString(isId ? "id-ID" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const canCancel = ["pending_payment", "paid", "processing"].includes(order.status);
  const canAdvance = ["paid", "processing", "shipped"].includes(order.status);
  const isFinalStatus = order.status === "delivered" || order.status === "cancelled";

  const advanceButtonLabel =
    order.status === "paid"
      ? t("advanceToProcessing")
      : order.status === "processing"
      ? t("advanceToShipped")
      : order.status === "shipped"
      ? t("advanceToDelivered")
      : "";

  const paymentMethodLabels: Record<PaymentMethod, string> = {
    credit_card: tPayment("creditCardTitle"),
    paypal: tPayment("paypalTitle"),
    bank_transfer: tPayment("bankTransferTitle"),
    qr: tPayment("qrisTitle"),
    e_wallet: tPayment("ewalletTitle"),
    cod: tPayment("codTitle"),
  };

  const destinationCountry =
    COUNTRIES.find((c) => c.code === order.shippingAddress.country)?.name[
      isId ? "id" : "en"
    ] ||
    order.shippingAddress.country ||
    "Indonesia";

  const estimateText =
    typeof order.shippingService.estimate === "object"
      ? order.shippingService.estimate[isId ? "id" : "en"]
      : order.shippingService.estimate;

  // Stepper progress calculation
  const steps = [
    { key: "paid", label: order.paymentMethod === "cod" ? t("stepOrdered") : t("stepPaid") },
    { key: "processing", label: t("stepProcessing") },
    { key: "shipped", label: t("stepShipped") },
    { key: "delivered", label: t("stepDelivered") },
  ];
  const currentStepIdx =
    order.status === "paid"
      ? 0
      : order.status === "processing"
      ? 1
      : order.status === "shipped"
      ? 2
      : order.status === "delivered"
      ? 3
      : -1;

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6">
      {/* Breadcrumb Navigation */}
      <Breadcrumb
        items={buildOrderDetailTrail(
          fromParam,
          order.orderNumber,
          {
            home: tCommon("home"),
            account: tAccount("title"),
            contact: tCommon("contact"),
            orders: t("title"),
          }
        )}
      />

      {/* Back link + Order Header */}
      <div className="border-b border-fko-border-grey pb-5 space-y-4">
        <Link
          href={ordersHref}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-fko-dark-grey hover:text-fko-charcoal transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>{t("backToOrders")}</span>
        </Link>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="font-mono font-bold text-2xl sm:text-3xl text-fko-charcoal tracking-tight">
                {order.orderNumber}
              </h1>
              <button
                type="button"
                onClick={() => handleCopy(order.orderNumber, "order")}
                className="p-1.5 bg-fko-off-white border border-fko-border-grey rounded-xs text-fko-dark-grey hover:text-fko-charcoal transition-colors cursor-pointer"
                title={tConfirmation("copyOrder")}
                aria-label={tConfirmation("copyOrder")}
              >
                {copiedOrder ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
            <p className="text-xs text-fko-dark-grey">
              {t("date")}: <span className="text-fko-charcoal font-medium">{formatDateTime(order.createdAt)}</span> • {order.contactEmail}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* TEMP DISABLED DEMO:
            {order.isSeed && (
              <span className="px-2 py-0.5 bg-fko-off-white border border-fko-border-grey rounded-xs text-[10px] font-medium text-fko-dark-grey">
                {t("demoSeedBadge")}
              </span>
            )}
            */}
            <OrderStatusBadge status={order.status} />
            <PaymentStatusBadge
              paymentStatus={order.paymentStatus}
              paymentMethod={order.paymentMethod}
            />
          </div>
        </div>
      </div>

      {/* Lifecycle Stepper OR Cancelled Banner */}
      {order.status === "cancelled" ? (
        <div className="p-5 bg-neutral-100 border border-neutral-300 rounded-xs flex items-start gap-3.5">
          <XCircle className="w-5 h-5 text-neutral-600 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs">
            <p className="font-heading font-bold text-sm text-fko-charcoal">
              {t("cancelledBannerTitle")}
            </p>
            {order.cancellation && (
              <p className="text-fko-dark-grey">
                {t("cancelledAtLabel")}: {formatDateTime(order.cancellation.at)}
                {order.cancellation.reason && (
                  <>
                    {" "}
                    • {t("cancelledReasonLabel")}:{" "}
                    <span className="font-medium text-fko-charcoal">
                      {order.cancellation.reason}
                    </span>
                  </>
                )}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white border border-fko-border-grey rounded-xs p-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {steps.map((step, idx) => {
              const completed = currentStepIdx >= idx;
              const isCurrent = currentStepIdx === idx;
              return (
                <div key={step.key} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold border transition-colors ${
                        completed
                          ? "bg-fko-charcoal text-white border-fko-charcoal"
                          : "bg-fko-off-white text-fko-dark-grey border-fko-border-grey"
                      }`}
                    >
                      {completed ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                    </div>
                    <div
                      className={`h-0.5 flex-1 hidden sm:block ${
                        idx < steps.length - 1
                          ? currentStepIdx > idx
                            ? "bg-fko-charcoal"
                            : "bg-fko-border-grey"
                          : "bg-transparent"
                      }`}
                    />
                  </div>
                  <p
                    className={`text-xs font-semibold ${
                      isCurrent
                        ? "text-fko-charcoal"
                        : completed
                        ? "text-fko-dark-grey"
                        : "text-fko-dark-grey"
                    }`}
                  >
                    {step.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Pending Payment Alert + Stock Check (QA Scenario 18 & D-09) */}
      {order.status === "pending_payment" && order.paymentMethod !== "cod" && (
        <div
          className={`p-5 rounded-xs border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
            pendingStockValidation.valid
              ? "bg-amber-50/80 border-amber-200"
              : "bg-red-50 border-red-300"
          }`}
          role="alert"
        >
          <div className="flex items-start gap-3">
            {pendingStockValidation.valid ? (
              <CreditCard className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1 text-xs">
              <p
                className={`font-bold text-sm ${
                  pendingStockValidation.valid ? "text-amber-950" : "text-red-950"
                }`}
              >
                {pendingStockValidation.valid
                  ? t("statusLabels.pending_payment")
                  : t("stockBlockedTitle")}
              </p>
              <p
                className={
                  pendingStockValidation.valid ? "text-amber-900" : "text-red-800"
                }
              >
                {pendingStockValidation.valid
                  ? t("advancePendingPaymentNotice")
                  : t("stockBlockedDesc")}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {pendingStockValidation.valid ? (
              <Link
                href={appendQueryParams(`/checkout/payment/${order.orderNumber}`, {
                  from: "order-detail",
                  origin: fromParam === "contact" ? "contact" : null,
                })}
                className="px-5 py-2.5 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-black transition-colors inline-flex items-center gap-2"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>
                  {order.paymentStatus === "failed" ? t("payFailedRetry") : t("payNow")}
                </span>
              </Link>
            ) : (
              canCancel && (
                <button
                  type="button"
                  onClick={() => setShowCancelModal(true)}
                  className="px-5 py-2.5 bg-red-600 text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-red-700 transition-colors cursor-pointer"
                >
                  {t("cancelOrder")}
                </button>
              )
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (7 cols): Items, Tracking, Timeline */}
        <div className="lg:col-span-7 space-y-6">
          {/* Order Cancel Action (preserved) + TEMP DISABLED DEMO Controls Panel */}
          {canCancel && (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={isMutating}
                onClick={() => setShowCancelModal(true)}
                className="px-4 py-2.5 bg-white border border-red-300 text-red-700 text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-red-50 transition-colors disabled:opacity-50 inline-flex items-center gap-2 cursor-pointer"
              >
                <XCircle className="w-4 h-4" />
                <span>{t("cancelOrder")}</span>
              </button>
            </div>
          )}

          {/* TEMP DISABLED DEMO: Demo Controls Panel (D-03, T6, QA Scenario 20)
          <section className="bg-white border-2 border-fko-charcoal/20 rounded-xs p-6 space-y-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-fko-charcoal" />
                <h2 className="text-xs font-bold uppercase tracking-wider text-fko-charcoal">
                  {t("demoControlsTitle")}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoSimulate(!autoSimulate)}
                  aria-pressed={autoSimulate}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs border text-[10px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    autoSimulate
                      ? "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100"
                      : "bg-fko-off-white text-fko-dark-grey border-fko-border-grey hover:border-fko-charcoal"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      autoSimulate ? "bg-emerald-500 animate-pulse" : "bg-neutral-400"
                    }`}
                  />
                  <span>
                    {t("autoSimLabel")}: {autoSimulate ? t("autoSimOn") : t("autoSimOff")}
                  </span>
                </button>
                <span className="px-2 py-0.5 bg-fko-off-white border border-fko-border-grey rounded-xs text-[10px] font-mono font-semibold text-fko-dark-grey uppercase">
                  T6 / T7
                </span>
              </div>
            </div>

            <p className="text-xs text-fko-dark-grey leading-relaxed">
              {t("demoControlsDesc")}
            </p>

            {canAdvance && order.isSeed && (
              <p className="text-[11px] text-fko-dark-grey bg-fko-off-white border border-fko-border-grey rounded-xs px-3 py-2">
                {t("demoSeedHint")}
              </p>
            )}

            {canAdvance && !order.isSeed && autoSimulate && (
              <p className="text-[11px] text-emerald-800 bg-emerald-50/70 border border-emerald-200 rounded-xs px-3 py-2">
                {t("liveAutoProgressHint")}
              </p>
            )}

            <div className="pt-2 flex flex-wrap items-center gap-3">
              {canAdvance && (
                <button
                  type="button"
                  disabled={isMutating}
                  onClick={handleAdvanceStatus}
                  className="px-5 py-2.5 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-black transition-colors disabled:opacity-50 inline-flex items-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{advanceButtonLabel}</span>
                </button>
              )}

              {canCancel && (
                <button
                  type="button"
                  disabled={isMutating}
                  onClick={() => setShowCancelModal(true)}
                  className="px-4 py-2.5 bg-white border border-red-300 text-red-700 text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-red-50 transition-colors disabled:opacity-50 inline-flex items-center gap-2 cursor-pointer"
                >
                  <XCircle className="w-4 h-4" />
                  <span>{t("cancelOrder")}</span>
                </button>
              )}

              {!canAdvance && order.status === "pending_payment" && (
                <p className="text-xs text-amber-800 font-medium">
                  {t("advancePendingPaymentNotice")}
                </p>
              )}

              {isFinalStatus && (
                <p className="text-xs text-fko-dark-grey italic">
                  {t("advanceFinalNotice")}
                </p>
              )}
            </div>
          </section>
          */}

          {/* Shipment Tracking Card (D-04) */}
          <section className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-fko-border-grey pb-3">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-fko-charcoal" />
                <h2 className="text-xs uppercase tracking-wider font-semibold text-fko-charcoal">
                  {t("tracking")}
                </h2>
              </div>
              <span className="text-xs font-medium text-fko-dark-grey">
                {order.shippingService.name} ({estimateText})
              </span>
            </div>

            {order.tracking ? (
              <div className="space-y-4">
                <div className="p-3.5 bg-fko-off-white border border-fko-border-grey rounded-xs flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-fko-dark-grey block">
                      {t("trackingNumber")}
                    </span>
                    <span className="font-mono font-bold text-sm text-fko-charcoal">
                      {order.tracking.number}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(order.tracking!.number, "tracking")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-fko-border-grey text-xs font-medium text-fko-charcoal rounded-xs hover:border-fko-charcoal cursor-pointer"
                  >
                    {copiedTracking ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-fko-dark-grey" />
                    )}
                    <span>{t("copyTracking")}</span>
                  </button>
                </div>

                <ul className="space-y-3 border-l-2 border-fko-charcoal/20 pl-4 ml-1">
                  {[...order.tracking.events].reverse().map((ev, idx) => (
                    <li key={idx} className="space-y-0.5 text-xs">
                      <p className="font-semibold text-fko-charcoal">
                        {isId ? ev.message.id : ev.message.en}
                      </p>
                      <p className="text-[11px] text-fko-dark-grey">
                        {formatDateTime(ev.at)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-xs text-fko-dark-grey leading-relaxed">
                {t("trackingEmpty")}
              </p>
            )}
          </section>

          {/* Items Ordered (Immutable Snapshot) */}
          <section className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-fko-border-grey pb-3">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-fko-charcoal" />
                <h2 className="text-xs uppercase tracking-wider font-semibold text-fko-charcoal">
                  {tConfirmation("orderItems")}
                </h2>
              </div>
              <span className="text-xs text-fko-dark-grey">
                {order.items.length} {tConfirmation("productStyles")}
              </span>
            </div>

            <div className="divide-y divide-fko-border-grey/60">
              {order.items.map((item, idx) => (
                <div
                  key={`${item.variantId}-${idx}`}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative w-14 h-18 bg-fko-off-white border border-fko-border-grey rounded-xs overflow-hidden shrink-0">
                      <Image
                        src={item.imageSrc}
                        alt={item.productName}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-sm font-semibold text-fko-charcoal truncate">
                        {item.productName}
                      </p>
                      <p className="text-xs text-fko-dark-grey">
                        {item.colorLabel[isId ? "id" : "en"] || item.colorLabel.id} •{" "}
                        {tCommon("size")}: {item.size} • Qty: {item.quantity}
                      </p>
                      <p className="text-[11px] font-mono text-fko-dark-grey">
                        {item.sku}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[11px] text-fko-dark-grey">
                      {item.quantity} × {formatCurrency(item.unitPrice)}
                    </p>
                    <p className="text-sm font-semibold text-fko-charcoal">
                      {formatCurrency(item.lineTotal)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column (5 cols): Summary, Shipping Address, History */}
        <div className="lg:col-span-5 space-y-6">
          {/* Financial Breakdown */}
          <section className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-4">
            <h2 className="text-xs uppercase tracking-wider font-semibold text-fko-charcoal border-b border-fko-border-grey pb-3">
              {tConfirmation("paymentSummary")}
            </h2>

            <div className="space-y-2 text-xs text-fko-dark-grey">
              <div className="flex items-center justify-between">
                <span>{tPayment("method")}</span>
                <span className="font-semibold text-fko-charcoal">
                  {paymentMethodLabels[order.paymentMethod] || order.paymentMethod}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>{tConfirmation("subtotal")}</span>
                <span className="font-medium text-fko-charcoal">
                  {formatCurrency(order.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>
                  {tConfirmation("shipping")} ({order.shippingService.name})
                </span>
                <span className="font-medium text-fko-charcoal">
                  {formatCurrency(order.shippingFee)}
                </span>
              </div>
              <div className="pt-3 border-t border-fko-border-grey flex items-baseline justify-between text-base font-bold text-fko-charcoal">
                <span>{tConfirmation("total")}</span>
                <div className="text-right">
                  <span className="font-display block">
                    {formatCurrency(order.total)}
                  </span>
                  <span className="text-[11px] font-medium text-fko-dark-grey block">
                    ≈ {formatApproximateUSD(order.total)}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Shipping Address Snapshot */}
          <section className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-3">
            <div className="flex items-center justify-between border-b border-fko-border-grey pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-fko-charcoal" />
                <h2 className="text-xs uppercase tracking-wider font-semibold text-fko-charcoal">
                  {tConfirmation("shippingAddress")}
                </h2>
              </div>
              <span className="px-2 py-0.5 bg-fko-off-white border border-fko-border-grey text-[10px] font-semibold text-fko-charcoal rounded-xs">
                {order.shippingAddress.country || "ID"}
              </span>
            </div>

            <div className="text-xs space-y-1 text-fko-dark-grey">
              <p className="font-semibold text-fko-charcoal text-sm">
                {order.shippingAddress.recipientName}
              </p>
              <p className="text-fko-dark-grey">{order.shippingAddress.phone}</p>
              <p className="leading-relaxed pt-1">
                {order.shippingAddress.street}
                {order.shippingAddress.district
                  ? `, ${order.shippingAddress.district}`
                  : ""}
                <br />
                {order.shippingAddress.city}, {order.shippingAddress.province}{" "}
                {order.shippingAddress.postalCode}
                <br />
                <span className="font-medium text-fko-charcoal">
                  {destinationCountry}
                </span>
              </p>
            </div>
          </section>

          {/* Status History & Payment Attempts */}
          <section className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-fko-border-grey pb-3">
              <Clock className="w-4 h-4 text-fko-charcoal" />
              <h2 className="text-xs uppercase tracking-wider font-semibold text-fko-charcoal">
                {t("statusTimeline")}
              </h2>
            </div>

            <ul className="space-y-3 border-l-2 border-fko-border-grey pl-4 ml-1">
              {[...order.statusHistory].reverse().map((entry, idx) => (
                <li key={idx} className="space-y-0.5 text-xs">
                  <p className="font-semibold text-fko-charcoal">
                    {t(`statusLabels.${entry.status}`)}
                  </p>
                  <p className="text-[11px] text-fko-dark-grey leading-snug">
                    {t(`timelineNotes.${entry.status}`)}
                  </p>
                  <p className="text-[11px] text-fko-dark-grey">
                    {formatDateTime(entry.at)}
                  </p>
                </li>
              ))}
            </ul>

            {order.paymentAttempts.length > 0 && (
              <div className="pt-4 border-t border-fko-border-grey space-y-2.5">
                <p className="text-[11px] uppercase tracking-wider text-fko-dark-grey font-semibold">
                  {t("paymentAttemptsTitle")}
                </p>
                <div className="space-y-2">
                  {order.paymentAttempts.map((att) => (
                    <div
                      key={att.id}
                      className="flex items-center justify-between text-xs p-2 bg-fko-off-white border border-fko-border-grey rounded-xs"
                    >
                      <div>
                        <span
                          className={`font-semibold ${
                            att.result === "success" ? "text-emerald-700" : "text-red-700"
                          }`}
                        >
                          {att.result === "success"
                            ? t("attemptSuccess")
                            : t("attemptFailed")}
                        </span>
                        <span className="text-[11px] text-fko-dark-grey ml-2">
                          ({paymentMethodLabels[att.method] || att.method})
                        </span>
                      </div>
                      <span className="text-[10px] text-fko-dark-grey">
                        {formatDateTime(att.at)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Cancel Order Confirmation Modal (T7, D-05, D-08) */}
      {showCancelModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cancel-order-title"
        >
          <div className="bg-white border border-fko-border-grey rounded-xs max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 text-red-700">
                <div className="w-9 h-9 rounded-full bg-red-50 border border-red-200 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 id="cancel-order-title" className="font-heading font-bold text-base text-fko-charcoal">
                  {t("cancelDialogTitle")}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCancelModal(false)}
                className="p-1 text-fko-dark-grey hover:text-fko-charcoal cursor-pointer"
                aria-label={tCommon("close")}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs text-fko-dark-grey leading-relaxed">
              <p>{t("cancelDialogDesc")}</p>
              {order.stockDeducted && !order.stockRestored && (
                <p className="p-2.5 bg-fko-off-white border border-fko-border-grey rounded-xs text-fko-charcoal font-medium">
                  • {t("cancelDialogStockRestore")}
                </p>
              )}
              {order.paymentStatus === "paid" && (
                <p className="p-2.5 bg-sky-50 border border-sky-200 rounded-xs text-sky-900 font-medium">
                  • {t("cancelDialogRefund")}
                </p>
              )}
            </div>

            <div className="space-y-1.5 text-xs">
              <label htmlFor="cancel-reason" className="font-semibold text-fko-charcoal block">
                {t("cancelReasonLabel")}
              </label>
              <input
                id="cancel-reason"
                type="text"
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder={t("cancelReasonPlaceholder")}
                maxLength={120}
                className="w-full p-2.5 bg-fko-off-white border border-fko-border-grey rounded-xs text-xs focus:outline-none focus:ring-1 focus:ring-fko-charcoal"
              />
            </div>

            <div className="pt-3 border-t border-fko-border-grey flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowCancelModal(false)}
                className="px-4 py-2 bg-white border border-fko-border-grey text-xs font-medium text-fko-dark-grey rounded-xs hover:bg-fko-off-white cursor-pointer"
              >
                {tCommon("cancel")}
              </button>
              <button
                type="button"
                disabled={isMutating}
                onClick={handleConfirmCancel}
                className="px-4 py-2 bg-red-600 text-white text-xs font-semibold rounded-xs hover:bg-red-700 disabled:opacity-50 cursor-pointer"
              >
                {t("confirmCancelButton")}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

