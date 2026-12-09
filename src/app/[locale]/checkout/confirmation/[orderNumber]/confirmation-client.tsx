"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useOrders } from "@/contexts";
import { formatCurrency, formatApproximateUSD } from "@/lib/utils";
import { products, categories, COUNTRIES } from "@/data";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { appendQueryParams, buildTransactionPostCheckoutTrail } from "@/lib/navigation";
import { PaymentMethod } from "@/types";
import { toast } from "sonner";
import {
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ShoppingBag,
  Truck,
  MapPin,
  Calendar,
  ShieldCheck,
  ArrowRight,
  Package,
} from "lucide-react";

interface ConfirmationClientProps {
  orderNumber: string;
  locale: string;
}

export function ConfirmationClient({ orderNumber, locale }: ConfirmationClientProps) {
  const t = useTranslations("confirmation");
  const tPayment = useTranslations("payment");
  const tCommon = useTranslations("common");
  const tBag = useTranslations("bag");
  const tCheckout = useTranslations("checkout");
  const tAccount = useTranslations("account");
  const tOrders = useTranslations("orders");
  const isId = locale === "id";
  const searchParams = useSearchParams();
  const fromParam = searchParams.get("from");
  const originParam = searchParams.get("origin");
  const productIdParam = searchParams.get("productId");
  const variantIdParam = searchParams.get("variantId");
  const quantityParam = searchParams.get("quantity");
  const ordersHref = originParam === "contact" ? "/orders?from=contact" : "/orders";
  const { allOrders, isHydrated } = useOrders();
  const [mounted, setMounted] = useState(false);
  const [copiedOrder, setCopiedOrder] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const order = useMemo(() => {
    return allOrders.find((o) => o.orderNumber === orderNumber);
  }, [allOrders, orderNumber]);

  const buyNowProduct = useMemo(() => {
    if (fromParam !== "buy-now") return undefined;
    const pid = productIdParam || order?.items[0]?.productId;
    return pid ? products.find((p) => p.id === pid) : undefined;
  }, [fromParam, productIdParam, order]);

  const buyNowCategory = useMemo(
    () => (buyNowProduct ? categories.find((c) => c.id === buyNowProduct.categoryId) : undefined),
    [buyNowProduct]
  );

  const confirmationBreadcrumbItems = useMemo(
    () =>
      buildTransactionPostCheckoutTrail({
        from: fromParam,
        origin: originParam,
        orderNumber,
        hasOrder: Boolean(order),
        buyNowCheckoutHref: appendQueryParams("/checkout", {
          buyNow: "true",
          productId: buyNowProduct?.id,
          variantId: variantIdParam,
          quantity: quantityParam,
        }),
        productName: buyNowProduct?.name,
        productSlug: buyNowProduct?.slug,
        categoryName: buyNowCategory ? buyNowCategory.name[isId ? "id" : "en"] : undefined,
        categorySlug: buyNowCategory?.slug,
        currentLabel: t("title"),
        labels: {
          home: tCommon("home"),
          shop: tCommon("shop"),
          bag: tBag("title"),
          checkout: tCheckout("title"),
          account: tAccount("title"),
          contact: tCommon("contact"),
          orders: tOrders("title"),
        },
      }),
    [
      fromParam,
      originParam,
      orderNumber,
      order,
      buyNowProduct,
      buyNowCategory,
      variantIdParam,
      quantityParam,
      isId,
      t,
      tCommon,
      tBag,
      tCheckout,
      tAccount,
      tOrders,
    ]
  );

  const handleCopyOrderNumber = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(orderNumber);
      setCopiedOrder(true);
      setTimeout(() => setCopiedOrder(false), 2000);
      toast.success(t("copiedToast"));
    }
  };

  if (!mounted || !isHydrated) {
    return (
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 sm:pt-8 sm:pb-16 animate-pulse space-y-6">
        <div className="h-10 w-64 bg-fko-border-grey/60 rounded-xs mx-auto" />
        <div className="h-96 bg-white border border-fko-border-grey rounded-xs" />
      </main>
    );
  }

  if (!order) {
    return (
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-6 sm:space-y-5 sm:space-y-6">
        <Breadcrumb items={confirmationBreadcrumbItems} />
        <div className="max-w-3xl mx-auto py-8 sm:py-12 text-center">
          <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-fko-off-white text-fko-dark-grey border border-fko-border-grey">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-medium text-fko-charcoal mb-3">
            {t("orderNotFound")}
          </h1>
          <p className="text-fko-dark-grey text-sm max-w-md mx-auto mb-8">
            {t("orderNotFoundDesc", { orderNumber })}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-medium rounded-xs hover:bg-black transition-colors"
            >
              {t("backToCatalog")}
            </Link>
            <Link
              href={ordersHref}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-white text-fko-charcoal border border-fko-border-grey text-xs uppercase tracking-wider font-medium rounded-xs hover:bg-fko-off-white transition-colors"
            >
              {tOrders("title")}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const isCOD = order.paymentMethod === "cod";
  const estimateText =
    typeof order.shippingService.estimate === "object"
      ? locale === "id"
        ? order.shippingService.estimate.id
        : order.shippingService.estimate.en
      : order.shippingService.estimate;

  const formattedDate = new Date(order.createdAt).toLocaleDateString(
    locale === "id" ? "id-ID" : "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
  );

  const paymentMethodLabels: Record<PaymentMethod, string> = {
    credit_card: tPayment("creditCardTitle"),
    paypal: tPayment("paypalTitle"),
    bank_transfer: tPayment("bankTransferTitle"),
    qr: tPayment("qrisTitle"),
    e_wallet: tPayment("ewalletTitle"),
    cod: tPayment("codTitle"),
  };

  const destinationCountry =
    COUNTRIES.find((c) => c.code === order.shippingAddress.country)?.name[isId ? "id" : "en"] ||
    order.shippingAddress.country ||
    (isId ? "Indonesia" : "Indonesia");

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16">
      {/* Breadcrumb Navigation */}
      <Breadcrumb items={confirmationBreadcrumbItems} className="mb-8" />

      {/* Hero Success Block */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200 shadow-xs">
          <CheckCircle2 className="w-9 h-9 sm:w-11 sm:h-11" />
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-medium text-fko-charcoal tracking-tight mb-3">
          {isCOD ? t("codConfirmed") : t("orderPlaced")}
        </h1>
        <p className="text-sm sm:text-base text-fko-dark-grey leading-relaxed">
          {isCOD ? t("codNotice") : t("orderSuccessNotice")}
        </p>

        {/* Order Reference Box */}
        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 px-5 py-3 bg-fko-off-white border border-fko-border-grey rounded-xs">
          <span className="text-xs uppercase tracking-wider text-fko-dark-grey font-medium">
            {t("orderNumberLabel")}:
          </span>
          <span className="font-mono text-sm sm:text-base font-bold text-fko-charcoal">
            {order.orderNumber}
          </span>
          <button
            type="button"
            onClick={handleCopyOrderNumber}
            className="p-1 text-fko-dark-grey hover:text-fko-charcoal transition-colors ml-1 cursor-pointer"
            title={t("copyOrder")}
            aria-label={t("copyOrder")}
          >
            {copiedOrder ? (
              <Check className="w-4 h-4 text-emerald-600" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mandatory Demo Disclosure Banner */}
      <div className="mb-10 p-4 bg-fko-off-white border border-fko-border-grey rounded-xs flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-fko-charcoal shrink-0 mt-0.5" />
        <div className="text-xs text-fko-dark-grey leading-relaxed">
          <p className="font-semibold text-fko-charcoal uppercase tracking-wider text-[11px] mb-0.5">
            {t("portfolioSimulationNotice")}
          </p>
          <p>
            {t("transparencyDisclosure")}
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Status & Delivery Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 1. Status Info */}
          <div className="bg-white border border-fko-border-grey rounded-xs p-5 space-y-2">
            <span className="text-[11px] uppercase tracking-wider text-fko-dark-grey font-medium block">
              {t("orderStatus")}
            </span>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold rounded-xs uppercase tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {order.status === "processing" ? t("processingStatus") : order.status.toUpperCase()}
            </div>
            <p className="text-[11px] text-fko-dark-grey pt-1">
              {isCOD
                ? t("codPendingStatus")
                : `${t("paymentStatusLabel")} ${order.paymentStatus.toUpperCase()}`}
            </p>
          </div>

          {/* 2. Date Info */}
          <div className="bg-white border border-fko-border-grey rounded-xs p-5 space-y-2">
            <span className="text-[11px] uppercase tracking-wider text-fko-dark-grey font-medium block">
              {t("dateAndMethod")}
            </span>
            <p className="text-sm font-semibold text-fko-charcoal flex items-center gap-2">
              <Calendar className="w-4 h-4 text-fko-dark-grey" />
              <span>{formattedDate}</span>
            </p>
            <p className="text-[11px] text-fko-dark-grey truncate" title={paymentMethodLabels[order.paymentMethod] || order.paymentMethod}>
              {paymentMethodLabels[order.paymentMethod] || order.paymentMethod}
            </p>
          </div>

          {/* 3. Shipping & Tracking */}
          <div className="bg-white border border-fko-border-grey rounded-xs p-5 space-y-2">
            <span className="text-[11px] uppercase tracking-wider text-fko-dark-grey font-medium block">
              {t("shippingAndTracking")}
            </span>
            <p className="text-sm font-semibold text-fko-charcoal flex items-center gap-2">
              <Truck className="w-4 h-4 text-fko-dark-grey" />
              <span>{order.shippingService.name}</span>
            </p>
            <p className="text-[11px] text-fko-dark-grey">
              {tCommon("estimate")}: <strong className="text-fko-charcoal font-medium">{estimateText}</strong>
            </p>
            {order.tracking?.number ? (
              <p className="text-[11px] font-mono text-fko-charcoal bg-fko-off-white px-2 py-0.5 rounded-xs inline-block border border-fko-border-grey mt-1">
                {t("trackingLabel")} {order.tracking.number}
              </p>
            ) : (
              <p className="text-[10px] text-fko-dark-grey italic">
                {t("trackingPending")}
              </p>
            )}
          </div>
        </div>

        {/* Shipping Address Snapshot */}
        <div className="bg-white border border-fko-border-grey rounded-xs p-6">
          <div className="flex items-center justify-between pb-4 border-b border-fko-border-grey mb-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-fko-charcoal" />
              <h2 className="text-xs uppercase tracking-wider font-semibold text-fko-charcoal">
                {t("shippingAddress")}
              </h2>
            </div>
            <span className="px-2 py-0.5 bg-fko-off-white text-fko-charcoal text-[10px] font-semibold rounded-xs border border-fko-border-grey">
              {order.shippingAddress.country || "ID"}
            </span>
          </div>
          <div className="text-xs space-y-1">
            <p className="font-semibold text-fko-charcoal text-sm">
              {order.shippingAddress.recipientName}
            </p>
            <p className="text-fko-dark-grey">{order.shippingAddress.phone}</p>
            <p className="text-fko-dark-grey mt-1">
              {order.shippingAddress.street}
              {order.shippingAddress.district ? `, ${order.shippingAddress.district}` : ""},{" "}
              {order.shippingAddress.city}, {order.shippingAddress.province}{" "}
              {order.shippingAddress.postalCode}, {destinationCountry}
            </p>
          </div>
        </div>

        {/* Itemized Purchase Snapshot (Immutable) */}
        <div className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-fko-border-grey">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-fko-charcoal" />
              <h2 className="text-xs uppercase tracking-wider font-semibold text-fko-charcoal">
                {t("orderItems")}
              </h2>
            </div>
            <span className="text-xs text-fko-dark-grey">
              {order.items.length} {t("productStyles")}
            </span>
          </div>

          <div className="divide-y divide-fko-border-grey/60">
            {order.items.map((item, idx) => (
              <div
                key={`${item.variantId}-${idx}`}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-20 bg-fko-off-white rounded-xs overflow-hidden shrink-0 border border-fko-border-grey">
                    <Image
                      src={item.imageSrc}
                      alt={item.productName}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-fko-charcoal">
                      {item.productName}
                    </h3>
                    <p className="text-xs text-fko-dark-grey mt-0.5">
                      {tCommon("size")}: <span className="font-medium text-fko-charcoal">{item.size}</span> • Qty: <span className="font-medium text-fko-charcoal">{item.quantity}</span>
                    </p>
                    <p className="text-xs text-fko-dark-grey mt-0.5">
                      SKU: <span className="font-mono text-[11px]">{item.sku}</span>
                    </p>
                  </div>
                </div>

                <div className="sm:text-right">
                  <p className="text-xs text-fko-dark-grey">
                    {item.quantity} x {formatCurrency(item.unitPrice)}
                  </p>
                  <p className="text-sm font-semibold text-fko-charcoal mt-0.5">
                    {formatCurrency(item.lineTotal)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Totals */}
          <div className="pt-4 border-t border-fko-border-grey space-y-2 text-xs text-fko-dark-grey max-w-sm ml-auto">
            <div className="flex justify-between">
              <span>{t("subtotal")}</span>
              <span className="font-medium text-fko-charcoal">
                {formatCurrency(order.subtotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>{t("shipping")}</span>
              <span className="font-medium text-fko-charcoal">
                {formatCurrency(order.shippingFee)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-fko-border-grey text-base font-bold text-fko-charcoal items-baseline">
              <span>{t("total")}</span>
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
        </div>

        {/* CTA Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={ordersHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-black transition-colors shadow-sm cursor-pointer"
          >
            <span>{t("viewOrders")}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-fko-charcoal border border-fko-border-grey text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-fko-off-white transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t("continueShopping")}</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
