"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { useSearchParams } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { useAuth, useOrders } from "@/contexts";
import { formatCurrency, formatApproximateUSD } from "@/lib/utils";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { appendQueryParams, buildOrdersTrail } from "@/lib/navigation";
import { AccountNav } from "@/components/account/account-nav";
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from "@/components/orders/order-status-badge";
import {
  Package,
  ArrowRight,
  Truck,
  CreditCard,
  User,
  ShoppingBag,
} from "lucide-react";
// TEMP DISABLED DEMO: import { RefreshCw } from "lucide-react";
import { toast } from "sonner";
// TEMP DISABLED DEMO: import { demoCustomer } from "@/data";

type FilterKey =
  | "all"
  | "pending_payment"
  | "paid"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export function OrdersClient() {
  const t = useTranslations("orders");
  const tAccount = useTranslations("account");
  const tCommon = useTranslations("common");
  const searchParams = useSearchParams();
  const fromParam = searchParams.get("from");
  const locale = useLocale() as "id" | "en";
  const isId = locale === "id";

  const {
    customer,
    isAuthenticated,
    isHydrated: isAuthHydrated,
    // TEMP DISABLED DEMO: signInAsDemo,
  } = useAuth();
  const {
    orders,
    isHydrated: isOrdersHydrated,
    // TEMP DISABLED DEMO: autoSimulate, setAutoSimulate,
  } = useOrders();

  const [mounted, setMounted] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  useEffect(() => {
    setMounted(true);
  }, []);

  const sortedOrders = useMemo(() => {
    return [...orders].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (activeFilter === "all") return sortedOrders;
    return sortedOrders.filter((o) => o.status === activeFilter);
  }, [sortedOrders, activeFilter]);

  const filterTabs: { key: FilterKey; label: string; count: number }[] = [
    { key: "all", label: t("filterAll"), count: sortedOrders.length },
    {
      key: "pending_payment",
      label: t("filterPending"),
      count: sortedOrders.filter((o) => o.status === "pending_payment").length,
    },
    {
      key: "paid",
      label: t("filterPaid"),
      count: sortedOrders.filter((o) => o.status === "paid").length,
    },
    {
      key: "processing",
      label: t("filterProcessing"),
      count: sortedOrders.filter((o) => o.status === "processing").length,
    },
    {
      key: "shipped",
      label: t("filterShipped"),
      count: sortedOrders.filter((o) => o.status === "shipped").length,
    },
    {
      key: "delivered",
      label: t("filterDelivered"),
      count: sortedOrders.filter((o) => o.status === "delivered").length,
    },
    {
      key: "cancelled",
      label: t("filterCancelled"),
      count: sortedOrders.filter((o) => o.status === "cancelled").length,
    },
  ];

  if (!mounted || !isAuthHydrated || !isOrdersHydrated) {
    return (
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6 animate-pulse">
        <div className="h-4 w-48 bg-fko-border-grey/60 rounded-xs" />
        <div className="h-12 bg-white border border-fko-border-grey rounded-xs" />
        <div className="space-y-4">
          <div className="h-36 bg-white border border-fko-border-grey rounded-xs" />
          <div className="h-36 bg-white border border-fko-border-grey rounded-xs" />
        </div>
      </main>
    );
  }

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6">
      {/* Breadcrumb Navigation */}
      <Breadcrumb
        items={buildOrdersTrail(fromParam, {
          home: tCommon("home"),
          account: tAccount("title"),
          contact: tCommon("contact"),
          orders: t("title"),
        })}
      />

      {/* Page Header */}
      <div className="border-b border-fko-border-grey pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-fko-dark-grey block">
            FKO • {t("historyTitle")}
          </span>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal tracking-tight mt-1">
            {t("title")}
          </h1>
          <p className="text-xs text-fko-dark-grey mt-1 max-w-2xl">
            {t("historyDesc")}
          </p>
        </div>

        {/* Session Ownership Context Badge (D-16) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-fko-off-white border border-fko-border-grey rounded-xs text-[11px] font-medium text-fko-charcoal">
            <User className="w-3.5 h-3.5 text-fko-dark-grey" />
            <span>
              {isAuthenticated && customer
                ? t("sessionAccountBadge", { email: customer.email })
                : t("sessionGuestBadge")}
            </span>
          </span>
          {!isAuthenticated && (
            <Link
              href="/sign-in"
              className="px-3 py-1.5 bg-fko-charcoal text-white text-[11px] font-semibold rounded-xs hover:bg-black transition-colors"
            >
              {t("signInPrompt")}
            </Link>
          )}
        </div>
      </div>

      {isAuthenticated && customer && <AccountNav />}

      {/* Empty State */}
      {sortedOrders.length === 0 ? (
        <div className="bg-white border border-fko-border-grey rounded-xs p-10 text-center space-y-4 max-w-xl mx-auto">
          <Package className="w-12 h-12 text-fko-dark-grey mx-auto opacity-50" />
          <div className="space-y-1">
            <h2 className="font-heading font-bold text-lg text-fko-charcoal">
              {t("empty")}
            </h2>
            <p className="text-xs text-fko-dark-grey leading-relaxed">
              {t("emptyDesc")}
            </p>
          </div>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-fko-charcoal text-white text-xs uppercase tracking-widest font-semibold rounded-xs hover:bg-black transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t("exploreCatalog")}</span>
            </Link>
            {/* TEMP DISABLED DEMO:
            {!isAuthenticated && (
              <button
                type="button"
                onClick={() => {
                  signInAsDemo();
                  toast.success(
                    tAccount("signInSuccessToast", {
                      name: demoCustomer.displayName,
                    })
                  );
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-fko-charcoal border border-fko-border-grey text-xs uppercase tracking-widest font-semibold rounded-xs hover:border-fko-charcoal transition-colors cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>{t("tryDemoAccountOrders")}</span>
              </button>
            )}
            */}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* TEMP DISABLED DEMO: Auto-Progress Simulation Bar
          <div className="bg-fko-off-white border border-fko-border-grey rounded-xs p-3.5 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-2.5 text-xs">
              <RefreshCw
                className={`w-4 h-4 shrink-0 mt-0.5 sm:mt-0 ${
                  autoSimulate ? "text-emerald-600" : "text-fko-dark-grey"
                }`}
              />
              <div>
                <span className="font-semibold text-fko-charcoal">
                  {t("autoSimLabel")}
                </span>
                <p className="text-[11px] text-fko-dark-grey leading-snug">
                  {t("autoSimDesc")}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAutoSimulate(!autoSimulate)}
              aria-pressed={autoSimulate}
              className={`shrink-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-xs border text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                autoSimulate
                  ? "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100"
                  : "bg-white text-fko-dark-grey border-fko-border-grey hover:border-fko-charcoal"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  autoSimulate ? "bg-emerald-500 animate-pulse" : "bg-neutral-400"
                }`}
              />
              <span>{autoSimulate ? t("autoSimOn") : t("autoSimOff")}</span>
            </button>
          </div>
          */}

          {/* Status Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveFilter(tab.key)}
                className={`px-3.5 py-2 text-xs font-medium rounded-xs border whitespace-nowrap transition-colors cursor-pointer ${
                  activeFilter === tab.key
                    ? "bg-fko-charcoal text-white border-fko-charcoal"
                    : "bg-white text-fko-dark-grey border-fko-border-grey hover:border-fko-charcoal"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>

          {filteredOrders.length === 0 ? (
            <div className="bg-white border border-fko-border-grey rounded-xs p-8 text-center text-xs text-fko-dark-grey">
              {t("noFilterMatches")}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => {
                const formattedDate = new Date(order.createdAt).toLocaleDateString(
                  isId ? "id-ID" : "en-US",
                  {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  }
                );
                const firstItem = order.items[0];
                const totalQty = order.items.reduce((acc, i) => acc + i.quantity, 0);
                const needsPayment =
                  order.status === "pending_payment" && order.paymentMethod !== "cod";

                return (
                  <article
                    key={order.id}
                    className="bg-white border border-fko-border-grey rounded-xs p-5 sm:p-6 space-y-4 hover:border-fko-charcoal/40 transition-colors"
                  >
                    {/* Card Header: Order No, Date, Badges */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-fko-border-grey">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-fko-dark-grey block">
                            {t("orderNumber")}
                          </span>
                          <span className="font-mono font-bold text-sm text-fko-charcoal">
                            {order.orderNumber}
                          </span>
                        </div>
                        <div className="text-xs text-fko-dark-grey">
                          <span className="hidden sm:inline mr-3 text-fko-border-grey">|</span>
                          {formattedDate}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {order.isSeed && (
                          <span className="px-2 py-0.5 bg-fko-off-white border border-fko-border-grey rounded-xs text-[10px] font-medium text-fko-dark-grey">
                            {t("demoSeedBadge")}
                          </span>
                        )}
                        <OrderStatusBadge status={order.status} />
                        <PaymentStatusBadge
                          paymentStatus={order.paymentStatus}
                          paymentMethod={order.paymentMethod}
                        />
                      </div>
                    </div>

                    {/* Card Body: First Item Preview + Totals + Actions */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        {firstItem && (
                          <div className="relative w-14 h-18 bg-fko-off-white border border-fko-border-grey rounded-xs overflow-hidden shrink-0">
                            <Image
                              src={firstItem.imageSrc}
                              alt={firstItem.productName}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                        )}
                        <div className="min-w-0 space-y-1">
                          <p className="text-sm font-semibold text-fko-charcoal truncate">
                            {firstItem?.productName}
                            {order.items.length > 1 && (
                              <span className="text-xs font-normal text-fko-dark-grey ml-1.5">
                                {t("moreItemsCount", { count: order.items.length - 1 })}
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-fko-dark-grey">
                            {t("itemsOrderedCount", { count: totalQty })} •{" "}
                            {order.shippingService.name}
                          </p>
                          <p className="text-[11px] text-fko-dark-grey">
                            {t(`cardStageHint.${order.status}`)}
                          </p>
                          {order.tracking?.number && (
                            <p className="inline-flex items-center gap-1.5 text-[11px] font-mono text-fko-charcoal bg-fko-off-white px-2 py-0.5 border border-fko-border-grey rounded-xs">
                              <Truck className="w-3 h-3 text-fko-dark-grey" />
                              <span>{order.tracking.number}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between md:justify-end gap-4 pt-2 md:pt-0 border-t md:border-0 border-fko-border-grey">
                        <div className="sm:text-right">
                          <span className="text-[10px] uppercase tracking-wider text-fko-dark-grey block">
                            {t("total")}
                          </span>
                          <span className="font-heading font-bold text-base text-fko-charcoal block">
                            {formatCurrency(order.total)}
                          </span>
                          <span className="text-[10px] text-fko-dark-grey block">
                            ≈ {formatApproximateUSD(order.total)}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {needsPayment && (
                            <Link
                              href={appendQueryParams(`/checkout/payment/${order.orderNumber}`, {
                                from: "orders",
                                origin: fromParam === "contact" ? "contact" : null,
                              })}
                              className="px-3.5 py-2 bg-amber-600 text-white text-xs font-semibold rounded-xs hover:bg-amber-700 transition-colors inline-flex items-center gap-1.5"
                            >
                              <CreditCard className="w-3.5 h-3.5" />
                              <span>
                                {order.paymentStatus === "failed"
                                  ? t("payFailedRetry")
                                  : t("payNow")}
                              </span>
                            </Link>
                          )}
                          <Link
                            href={appendQueryParams(`/orders/${order.orderNumber}`, {
                              from: fromParam === "contact" ? "contact" : null,
                            })}
                            className="px-4 py-2 bg-fko-charcoal text-white text-xs font-semibold rounded-xs hover:bg-black transition-colors inline-flex items-center gap-1.5"
                          >
                            <span>{t("viewDetails")}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </main>
  );
}
