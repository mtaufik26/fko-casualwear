"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import { Link, useRouter } from "@/i18n/routing";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useOrders } from "@/contexts";
import { formatCurrency, formatApproximateUSD } from "@/lib/utils";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { appendQueryParams, buildTransactionPostCheckoutTrail } from "@/lib/navigation";
import {
  simulateSuccessfulPayment,
  simulateFailedPayment,
  changePaymentMethod,
  validateStockAvailability,
} from "@/lib/services";
import { getStorageItem, setStorageItem, STORAGE_KEYS } from "@/lib/storage";
import { products, categories, seedInventory, COUNTRIES } from "@/data";
import { Inventory, PaymentMethod } from "@/types";
import { toast } from "sonner";
import {
  CheckCircle2,
  AlertCircle,
  XCircle,
  Copy,
  Check,
  CreditCard,
  QrCode,
  Wallet,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Building2,
  RotateCcw,
  Lock,
  Smartphone,
} from "lucide-react";

interface PaymentClientProps {
  orderNumber: string;
  locale: string;
}

export function PaymentClient({ orderNumber, locale }: PaymentClientProps) {
  const t = useTranslations("payment");
  const tCommon = useTranslations("common");
  const tBag = useTranslations("bag");
  const tCheckout = useTranslations("checkout");
  const tAccount = useTranslations("account");
  const tOrders = useTranslations("orders");
  const tConfirmation = useTranslations("confirmation");
  const isId = locale === "id";
  const router = useRouter();
  const searchParams = useSearchParams();
  const fromParam = searchParams.get("from");
  const originParam = searchParams.get("origin");
  const productIdParam = searchParams.get("productId");
  const variantIdParam = searchParams.get("variantId");
  const quantityParam = searchParams.get("quantity");
  const { allOrders, saveOrder, isHydrated } = useOrders();

  const failureRef = useRef<HTMLDivElement>(null);
  const methodSectionRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);
  const [liveInventory, setLiveInventory] = useState<Inventory>(seedInventory);
  const [copiedVA, setCopiedVA] = useState(false);
  const [copiedAmount, setCopiedAmount] = useState(false);
  const [copiedSwift, setCopiedSwift] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isChangingMethod, setIsChangingMethod] = useState(false);
  const [bankTab, setBankTab] = useState<"va" | "swift">("va");
  const [selectedBank, setSelectedBank] = useState<"BCA" | "Mandiri" | "BNI">("BCA");
  const [selectedEWallet, setSelectedEWallet] = useState<"GoPay" | "OVO" | "DANA" | "ApplePay">("GoPay");

  // Demo Card Form State
  const [cardNumber, setCardNumber] = useState("4242 4242 4242 4242");
  const [cardExpiry, setCardExpiry] = useState("12/28");
  const [cardCvc, setCardCvc] = useState("123");
  const [cardName, setCardName] = useState("");

  useEffect(() => {
    setMounted(true);
    setLiveInventory(getStorageItem<Inventory>(STORAGE_KEYS.INVENTORY, seedInventory));
  }, []);

  const order = useMemo(() => {
    return allOrders.find((o) => o.orderNumber === orderNumber);
  }, [allOrders, orderNumber]);

  const contextQueryParams = useMemo(
    () => ({
      from: fromParam,
      origin: originParam,
      productId: productIdParam,
      variantId: variantIdParam,
      quantity: quantityParam,
    }),
    [fromParam, originParam, productIdParam, variantIdParam, quantityParam]
  );

  const buyNowProduct = useMemo(() => {
    if (fromParam !== "buy-now") return undefined;
    const pid = productIdParam || order?.items[0]?.productId;
    return pid ? products.find((p) => p.id === pid) : undefined;
  }, [fromParam, productIdParam, order]);

  const buyNowCategory = useMemo(
    () => (buyNowProduct ? categories.find((c) => c.id === buyNowProduct.categoryId) : undefined),
    [buyNowProduct]
  );

  const paymentBreadcrumbItems = useMemo(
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

  useEffect(() => {
    if (order && !cardName) {
      setCardName(order.shippingAddress.recipientName || "Alex Morgan");
    }
  }, [order, cardName]);

  // Copy helper
  const handleCopy = (text: string, type: "va" | "amount" | "swift") => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      if (type === "va") {
        setCopiedVA(true);
        setTimeout(() => setCopiedVA(false), 2000);
      } else if (type === "amount") {
        setCopiedAmount(true);
        setTimeout(() => setCopiedAmount(false), 2000);
      } else {
        setCopiedSwift(true);
        setTimeout(() => setCopiedSwift(false), 2000);
      }
      toast.success(isId ? "Tersalin ke papan klip!" : "Copied to clipboard!");
    }
  };

  // 1. Simulate Success
  const handleSimulateSuccess = async () => {
    if (!order) return;
    setIsProcessing(true);

    try {
      const currentInventory = getStorageItem<Inventory>(
        STORAGE_KEYS.INVENTORY,
        seedInventory
      );

      const result = simulateSuccessfulPayment(
        order,
        currentInventory
      );

      if (result.type === "success" || result.type === "alreadyApplied") {
        setStorageItem(STORAGE_KEYS.INVENTORY, result.nextInventory);
        setLiveInventory(result.nextInventory);
        saveOrder(result.nextOrder);
        toast.success(isId ? "Pembayaran berhasil disimulasikan!" : "Payment simulated successfully!");
        router.push(
          appendQueryParams(`/checkout/confirmation/${order.orderNumber}`, contextQueryParams)
        );
      } else if (result.type === "insufficientStock") {
        setLiveInventory(currentInventory);
        toast.error(isId ? "Stok produk tidak mencukupi untuk menyelesaikan transaksi." : "Insufficient product stock to complete transaction.");
        setIsProcessing(false);
      } else {
        toast.error(result.error);
        setIsProcessing(false);
      }
    } catch (err) {
      console.error("Payment success simulation error:", err);
      toast.error(isId ? "Terjadi kesalahan saat memproses simulasi." : "An error occurred during simulation.");
      setIsProcessing(false);
    }
  };

  // 2. Simulate Failure
  const handleSimulateFailure = () => {
    if (!order) return;
    setIsProcessing(true);

    try {
      const result = simulateFailedPayment(order);
      if (result.success) {
        saveOrder(result.data);
        toast.error(
          isId
            ? "Pembayaran tidak berhasil disimulasikan. Silakan tinjau notifikasi dan pilih tindakan selanjutnya."
            : "Payment simulation failed. Please review the notice and choose next steps."
        );
        setTimeout(() => {
          failureRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    } catch (err) {
      console.error("Payment failure simulation error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  // 3. Retry Payment
  const handleRetryPayment = () => {
    if (!order) return;
    saveOrder({
      ...order,
      paymentStatus: "pending",
    });
    toast.info(
      isId
        ? "Status pembayaran dikembalikan ke Menunggu Pembayaran. Silakan coba kembali."
        : "Payment status reset to Pending. Please retry your payment."
    );
    setTimeout(() => {
      methodSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  // 4. Change Payment Method
  const handleChangeMethod = (newMethod: PaymentMethod) => {
    if (!order) return;
    const result = changePaymentMethod(order, newMethod);
    if (result.success) {
      saveOrder(result.data);
      setIsChangingMethod(false);
      const methodLabels: Record<PaymentMethod, string> = {
        credit_card: isId ? "Kartu Kredit / Debit Internasional" : "Global Credit / Debit Card",
        paypal: "PayPal",
        bank_transfer: isId ? "Transfer Bank / Wire" : "Bank Transfer & SWIFT",
        qr: isId ? "QRIS / Global QR" : "QRIS / QR Payment",
        e_wallet: "E-Wallet",
        cod: "Cash on Delivery",
      };
      toast.success(
        isId
          ? `Metode pembayaran diubah ke ${methodLabels[newMethod] || newMethod}`
          : `Payment method changed to ${methodLabels[newMethod] || newMethod}`
      );
    } else {
      toast.error(result.error || (isId ? "Gagal mengubah metode pembayaran." : "Failed to change payment method."));
    }
  };

  // Loading Skeleton
  if (!mounted || !isHydrated) {
    return (
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 sm:pt-8 sm:pb-16 animate-pulse space-y-6">
        <div className="h-6 w-48 bg-fko-border-grey/60 rounded-xs" />
        <div className="h-96 bg-white border border-fko-border-grey rounded-xs" />
      </main>
    );
  }

  // Not Found Fallback
  if (!order) {
    return (
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-6 sm:space-y-5 sm:space-y-6">
        <Breadcrumb items={paymentBreadcrumbItems} />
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
              href="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-medium rounded-xs hover:bg-black transition-colors"
            >
              {tConfirmation("backToCatalog")}
            </Link>
            <Link
              href={originParam === "contact" ? "/orders?from=contact" : "/orders"}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-white text-fko-charcoal border border-fko-border-grey text-xs uppercase tracking-wider font-medium rounded-xs hover:bg-fko-off-white transition-colors"
            >
              {tOrders("title")}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const isPaid =
    order.status === "paid" ||
    order.paymentStatus === "paid" ||
    order.status === "processing" ||
    order.status === "shipped" ||
    order.status === "delivered";
  const isCancelled = order.status === "cancelled";
  const isFailed = order.paymentStatus === "failed";
  const stockValidation = validateStockAvailability(
    order.items.map((i) => ({ variantId: i.variantId, quantity: i.quantity })),
    liveInventory
  );
  const stockBlocked = order.status === "pending_payment" && !stockValidation.valid;

  const vaNumbers = {
    BCA: "8808 1234 5678 9012",
    Mandiri: "8901 2345 6789 0123",
    BNI: "8701 3456 7890 1234",
  };

  const destinationCountry =
    COUNTRIES.find((c) => c.code === order.shippingAddress.country)?.name[isId ? "id" : "en"] ||
    order.shippingAddress.country;

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16">
      {/* Top Breadcrumb */}
      <Breadcrumb items={paymentBreadcrumbItems} className="mb-8" />

      {/* Mandatory Blueprint / Portfolio Notice */}
      <div className="mb-8 p-4 bg-fko-off-white border border-fko-border-grey rounded-xs flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-fko-charcoal shrink-0 mt-0.5" />
        <div className="text-xs text-fko-dark-grey leading-relaxed">
          <p className="font-semibold text-fko-charcoal uppercase tracking-wider text-[11px] mb-0.5">
            {isId
              ? "Simulasi Pembayaran Portofolio • Tanpa Pemrosesan Dana Riil"
              : "Portfolio Payment Simulation • No Real Money Charged"}
          </p>
          <p>
            {isId
              ? "Mendukung pelanggan internasional (kartu global, PayPal, wire transfer internasional). Transaksi ini berjalan sepenuhnya di browser lokal Anda tanpa integrasi gateway perbankan nyata."
              : "Supports global customers (international cards, PayPal, SWIFT wire transfer). This transaction executes purely within your local browser without actual banking gateways."}
          </p>
        </div>
      </div>

      {/* Already Paid Banner */}
      {isPaid && (
        <div className="mb-8 p-6 bg-emerald-50 border border-emerald-200 rounded-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <h2 className="text-sm font-semibold text-emerald-900">
                {t("orderPaidTitle")}
              </h2>
              <p className="text-xs text-emerald-700 mt-0.5">
                {isId ? "Status transaksi:" : "Transaction status:"}{" "}
                <span className="font-medium">{order.status.toUpperCase()}</span>.{" "}
                {t("orderPaidDesc")}
              </p>
            </div>
          </div>
          <Link
            href={appendQueryParams(`/checkout/confirmation/${order.orderNumber}`, contextQueryParams)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 text-white text-xs uppercase tracking-wider font-medium rounded-xs hover:bg-emerald-800 transition-colors shrink-0"
          >
            <span>{t("viewConfirmation")}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Stock Insufficient Alert Banner (T3b / QA Scenario 18) */}
      {(stockBlocked || isCancelled) && !isPaid && (
        <div
          role="alert"
          className="mb-8 p-5 bg-amber-50 border border-amber-300 rounded-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <h2 className="font-semibold text-amber-950 text-sm">
                {isCancelled
                  ? tOrders("cancelledBannerTitle")
                  : tOrders("stockBlockedTitle")}
              </h2>
              <p className="text-amber-900 leading-relaxed">
                {isCancelled
                  ? isId
                    ? "Pesanan ini telah dibatalkan dan pembayaran tidak dapat dilanjutkan."
                    : "This order has been cancelled and payment cannot be completed."
                  : tOrders("stockBlockedDesc")}
              </p>
            </div>
          </div>
          <Link
            href={appendQueryParams(`/orders/${order.orderNumber}`, {
              from: originParam === "contact" ? "contact" : null,
            })}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-fko-charcoal text-white text-xs font-semibold rounded-xs hover:bg-black transition-colors shrink-0"
          >
            <span>{isCancelled ? tOrders("viewDetails") : tOrders("cancelOrder")}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Elegant Payment Failed Banner */}
      {isFailed && !isPaid && !isCancelled && (
        <div
          ref={failureRef}
          tabIndex={-1}
          role="alert"
          aria-live="assertive"
          className="mb-8 p-4 sm:p-5 bg-white border border-red-200/90 border-l-4 border-l-red-600 rounded-xs shadow-xs focus:outline-none animate-in fade-in duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-full bg-red-50 text-red-600 border border-red-200 flex items-center justify-center shrink-0 mt-0.5">
              <XCircle className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-700 block">
                {t("failedBannerTag")}
              </span>
              <h2 className="font-heading font-semibold text-sm sm:text-base text-fko-charcoal tracking-tight">
                {t("failedBannerTitle")}
              </h2>
              <p className="text-xs text-fko-dark-grey max-w-xl leading-relaxed">
                {t("failedBannerDesc")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 pt-2 md:pt-0">
            <button
              type="button"
              onClick={handleRetryPayment}
              className="px-4 py-2 bg-fko-charcoal text-white text-xs font-semibold rounded-xs hover:bg-black transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t("failedActionRetry")}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsChangingMethod(true);
                setTimeout(() => {
                  methodSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
                }, 50);
              }}
              className="px-4 py-2 bg-white text-fko-charcoal border border-fko-border-grey text-xs font-medium rounded-xs hover:bg-fko-off-white transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>{t("failedActionChange")}</span>
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Payment Section (Left Column) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Header Card with Dual Currency Display */}
          <div ref={methodSectionRef} className="bg-white border border-fko-border-grey rounded-xs p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-fko-border-grey">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-fko-dark-grey font-medium">
                  {isId ? "Nomor Pesanan" : "Order Number"}
                </span>
                <div className="flex items-center gap-2.5 mt-0.5">
                  <p className="font-mono text-base font-bold text-fko-charcoal tracking-tight">
                    {order.orderNumber}
                  </p>
                  {isFailed && !isPaid && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-200 uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                      {t("statusFailed")}
                    </span>
                  )}
                </div>
              </div>
              <div className="sm:text-right">
                <span className="text-[11px] uppercase tracking-wider text-fko-dark-grey font-medium">
                  {isId ? "Total Tagihan (Global Standard)" : "Total Due (Global Standard)"}
                </span>
                <div className="flex items-center sm:justify-end gap-2 mt-0.5">
                  <div>
                    <p className="text-xl font-display font-bold text-fko-charcoal leading-tight">
                      {formatCurrency(order.total)}
                    </p>
                    <p className="text-xs font-semibold text-fko-dark-grey">
                      ≈ {formatApproximateUSD(order.total)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(order.total.toString(), "amount")}
                    className="p-1 text-fko-dark-grey hover:text-fko-charcoal transition-colors ml-1 cursor-pointer"
                    title={isId ? "Salin nominal total" : "Copy total amount"}
                    aria-label={isId ? "Salin nominal total" : "Copy total amount"}
                  >
                    {copiedAmount ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Change Payment Method Box */}
            {isChangingMethod && (
              <div className="mt-6 p-4 bg-fko-off-white border border-fko-border-grey rounded-xs">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-fko-charcoal">
                    {isId ? "Pilih Metode Pembayaran Lain" : "Select Another Payment Method"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsChangingMethod(false)}
                    className="text-xs text-fko-dark-grey hover:text-fko-charcoal cursor-pointer"
                  >
                    {isId ? "Batal" : "Cancel"}
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleChangeMethod("credit_card")}
                    className={`p-3 text-left border rounded-xs text-xs font-medium transition-all ${
                      order.paymentMethod === "credit_card"
                        ? "border-fko-charcoal bg-white shadow-xs"
                        : "border-fko-border-grey bg-white hover:border-fko-cool-grey"
                    }`}
                  >
                    <CreditCard className="w-4 h-4 mb-1 text-fko-charcoal" />
                    <p className="text-fko-charcoal font-semibold">{isId ? "Kartu Kredit / Debit" : "Credit / Debit Card"}</p>
                    <p className="text-[10px] text-fko-dark-grey">Visa, Mastercard, AMEX</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleChangeMethod("paypal")}
                    className={`p-3 text-left border rounded-xs text-xs font-medium transition-all ${
                      order.paymentMethod === "paypal"
                        ? "border-fko-charcoal bg-white shadow-xs"
                        : "border-fko-border-grey bg-white hover:border-fko-cool-grey"
                    }`}
                  >
                    <Wallet className="w-4 h-4 mb-1 text-fko-charcoal" />
                    <p className="text-fko-charcoal font-semibold">PayPal</p>
                    <p className="text-[10px] text-fko-dark-grey">{isId ? "Dompet Digital Global" : "Global Digital Wallet"}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleChangeMethod("bank_transfer")}
                    className={`p-3 text-left border rounded-xs text-xs font-medium transition-all ${
                      order.paymentMethod === "bank_transfer"
                        ? "border-fko-charcoal bg-white shadow-xs"
                        : "border-fko-border-grey bg-white hover:border-fko-cool-grey"
                    }`}
                  >
                    <Building2 className="w-4 h-4 mb-1 text-fko-charcoal" />
                    <p className="text-fko-charcoal font-semibold">{isId ? "Transfer Bank / Wire" : "Bank Transfer & Wire"}</p>
                    <p className="text-[10px] text-fko-dark-grey">{isId ? "Virtual Account & SWIFT" : "VA & SWIFT Wire"}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleChangeMethod("qr")}
                    className={`p-3 text-left border rounded-xs text-xs font-medium transition-all ${
                      order.paymentMethod === "qr"
                        ? "border-fko-charcoal bg-white shadow-xs"
                        : "border-fko-border-grey bg-white hover:border-fko-cool-grey"
                    }`}
                  >
                    <QrCode className="w-4 h-4 mb-1 text-fko-charcoal" />
                    <p className="text-fko-charcoal font-semibold">{isId ? "QRIS / Global QR" : "QRIS / QR Pay"}</p>
                    <p className="text-[10px] text-fko-dark-grey">{isId ? "Scan Non-Aktif Demo" : "Demo QR pattern"}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleChangeMethod("e_wallet")}
                    className={`p-3 text-left border rounded-xs text-xs font-medium transition-all sm:col-span-2 ${
                      order.paymentMethod === "e_wallet"
                        ? "border-fko-charcoal bg-white shadow-xs"
                        : "border-fko-border-grey bg-white hover:border-fko-cool-grey"
                    }`}
                  >
                    <Smartphone className="w-4 h-4 mb-1 text-fko-charcoal" />
                    <p className="text-fko-charcoal font-semibold">E-Wallet Demo</p>
                    <p className="text-[10px] text-fko-dark-grey">Apple Pay, GoPay, OVO, Google Pay</p>
                  </button>
                </div>
              </div>
            )}

            {/* Method Details */}
            <div className="mt-6 space-y-6">
              {/* 1. CREDIT / DEBIT CARD METHOD */}
              {order.paymentMethod === "credit_card" && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-fko-charcoal" />
                      <h3 className="text-sm font-semibold text-fko-charcoal">
                        {isId ? "Kartu Kredit / Debit Internasional" : "Global Credit / Debit Card"}
                      </h3>
                    </div>
                    {!isChangingMethod && !isPaid && (
                      <button
                        type="button"
                        onClick={() => setIsChangingMethod(true)}
                        className="text-xs text-fko-charcoal underline hover:text-black cursor-pointer"
                      >
                        {isId ? "Ubah Metode" : "Change"}
                      </button>
                    )}
                  </div>

                  {/* Visual Mock Credit Card */}
                  <div className="relative w-full max-w-sm mx-auto h-48 bg-gradient-to-tr from-fko-charcoal to-[#2a2a2a] rounded-xl p-5 text-white shadow-md flex flex-col justify-between overflow-hidden border border-neutral-700 select-none">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-7 bg-amber-200/80 rounded-xs border border-amber-300" />
                      <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase text-white/90">
                        <span>VISA</span>
                        <span>•</span>
                        <span>Mastercard</span>
                      </div>
                    </div>

                    <div className="font-mono text-base tracking-widest text-center text-white/95">
                      {cardNumber}
                    </div>

                    <div className="flex items-end justify-between text-[11px]">
                      <div>
                        <span className="text-[9px] uppercase tracking-wider text-white/60 block">Cardholder</span>
                        <span className="font-medium tracking-wide uppercase truncate max-w-[170px] block">
                          {cardName || order.shippingAddress.recipientName}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] uppercase tracking-wider text-white/60 block">Expires</span>
                        <span className="font-mono font-medium">{cardExpiry}</span>
                      </div>
                    </div>
                  </div>

                  {/* Demo Card Fields */}
                  <div className="p-4 bg-fko-off-white border border-fko-border-grey rounded-xs space-y-3">
                    <span className="text-[11px] uppercase tracking-wider text-fko-dark-grey font-semibold block">
                      {isId ? "Data Kartu Uji Coba Demo (Telah Terisi Otomatis)" : "Demo Test Card Data (Pre-filled)"}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="text-[10px] text-fko-dark-grey block mb-1">
                          {isId ? "Nomor Kartu" : "Card Number"}
                        </label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full p-2 bg-white border border-fko-border-grey rounded-xs font-mono text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-fko-dark-grey block mb-1">
                          {isId ? "Nama Pemilik Kartu" : "Cardholder Name"}
                        </label>
                        <input
                          type="text"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          className="w-full p-2 bg-white border border-fko-border-grey rounded-xs text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-fko-dark-grey block mb-1">
                          {isId ? "Kadaluarsa (MM/YY)" : "Expiration (MM/YY)"}
                        </label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full p-2 bg-white border border-fko-border-grey rounded-xs font-mono text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-fko-dark-grey block mb-1">CVC / CVV</label>
                        <input
                          type="text"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          className="w-full p-2 bg-white border border-fko-border-grey rounded-xs font-mono text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-fko-dark-grey">
                    <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>
                      {isId
                        ? "Enkripsi TLS 256-Bit • Otorisasi 3D Secure otomatis disimulasikan saat checkout."
                        : "256-Bit TLS Encryption • Simulated 3D Secure authorization upon submission."}
                    </span>
                  </div>
                </div>
              )}

              {/* 2. PAYPAL METHOD */}
              {order.paymentMethod === "paypal" && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Wallet className="w-4 h-4 text-fko-charcoal" />
                      <h3 className="text-sm font-semibold text-fko-charcoal">
                        PayPal Express Checkout Demo
                      </h3>
                    </div>
                    {!isChangingMethod && !isPaid && (
                      <button
                        type="button"
                        onClick={() => setIsChangingMethod(true)}
                        className="text-xs text-fko-charcoal underline hover:text-black cursor-pointer"
                      >
                        {isId ? "Ubah Metode" : "Change"}
                      </button>
                    )}
                  </div>

                  <div className="p-5 bg-[#003087]/5 border border-[#003087]/20 rounded-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-base text-[#003087]">PayPal</span>
                      <span className="text-xs font-medium text-fko-charcoal bg-white px-2.5 py-1 rounded-xs border border-fko-border-grey">
                        Global USD Checkout
                      </span>
                    </div>
                    <p className="text-xs text-fko-charcoal">
                      {isId ? "Akun PayPal terhubung:" : "Linked PayPal account:"}{" "}
                      <span className="font-semibold">{order.contactEmail || "alex.morgan@paypal-demo.com"}</span>
                    </p>
                    <div className="pt-2 border-t border-[#003087]/10 flex items-center justify-between text-xs">
                      <span className="text-fko-dark-grey">{isId ? "Nilai Konversi Pembayaran:" : "Converted Equivalent:"}</span>
                      <span className="font-bold text-sm text-fko-charcoal">
                        ≈ {formatApproximateUSD(order.total)}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-fko-dark-grey">
                    {isId
                      ? "Dalam simulasi demo portofolio ini, otorisasi dompet digital PayPal berlangsung instan tanpa membuka jendela pop-up perbankan riil."
                      : "In this portfolio demonstration, digital wallet authorization executes instantly without external popups."}
                  </p>
                </div>
              )}

              {/* 3. BANK TRANSFER & SWIFT WIRE */}
              {order.paymentMethod === "bank_transfer" && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-fko-charcoal" />
                      <h3 className="text-sm font-semibold text-fko-charcoal">
                        {isId ? "Transfer Bank & Wire Internasional" : "Bank Transfer & SWIFT Wire"}
                      </h3>
                    </div>
                    {!isChangingMethod && !isPaid && (
                      <button
                        type="button"
                        onClick={() => setIsChangingMethod(true)}
                        className="text-xs text-fko-charcoal underline hover:text-black cursor-pointer"
                      >
                        {isId ? "Ubah Metode" : "Change"}
                      </button>
                    )}
                  </div>

                  {/* Transfer Type Tab */}
                  <div className="flex items-center gap-2 border-b border-fko-border-grey pb-3">
                    <button
                      type="button"
                      onClick={() => setBankTab("va")}
                      className={`px-3 py-1.5 text-xs font-medium rounded-xs border transition-colors cursor-pointer ${
                        bankTab === "va"
                          ? "bg-fko-charcoal text-white border-fko-charcoal"
                          : "bg-fko-off-white text-fko-dark-grey border-fko-border-grey hover:text-fko-charcoal"
                      }`}
                    >
                      {isId ? "Virtual Account Domestik" : "Virtual Account (IDR)"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setBankTab("swift")}
                      className={`px-3 py-1.5 text-xs font-medium rounded-xs border transition-colors cursor-pointer ${
                        bankTab === "swift"
                          ? "bg-fko-charcoal text-white border-fko-charcoal"
                          : "bg-fko-off-white text-fko-dark-grey border-fko-border-grey hover:text-fko-charcoal"
                      }`}
                    >
                      International SWIFT / Wire
                    </button>
                  </div>

                  {bankTab === "va" ? (
                    <>
                      {/* Bank Tab Picker */}
                      <div className="flex items-center gap-2">
                        {(["BCA", "Mandiri", "BNI"] as const).map((bank) => (
                          <button
                            key={bank}
                            type="button"
                            onClick={() => setSelectedBank(bank)}
                            className={`px-2.5 py-1 text-xs font-medium rounded-xs border transition-colors cursor-pointer ${
                              selectedBank === bank
                                ? "bg-fko-charcoal text-white border-fko-charcoal"
                                : "bg-fko-off-white text-fko-dark-grey border-fko-border-grey hover:text-fko-charcoal"
                            }`}
                          >
                            Bank {bank}
                          </button>
                        ))}
                      </div>

                      {/* VA Number Display Box */}
                      <div className="p-4 bg-fko-off-white border border-fko-border-grey rounded-xs space-y-2">
                        <span className="text-[11px] uppercase tracking-wider text-fko-dark-grey font-medium">
                          {isId ? `Nomor Virtual Account (${selectedBank})` : `Virtual Account Number (${selectedBank})`}
                        </span>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-lg sm:text-xl font-bold tracking-wider text-fko-charcoal">
                            {vaNumbers[selectedBank]}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(vaNumbers[selectedBank].replace(/\s/g, ""), "va")}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-fko-border-grey text-xs font-medium rounded-xs text-fko-charcoal hover:bg-fko-border-grey/30 transition-colors shadow-xs cursor-pointer"
                          >
                            {copiedVA ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span>{isId ? "Tersalin" : "Copied"}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-fko-dark-grey" />
                                <span>{isId ? "Salin Nomor" : "Copy"}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    /* SWIFT Wire Details */
                    <div className="p-4 bg-fko-off-white border border-fko-border-grey rounded-xs space-y-2 text-xs">
                      <div className="flex items-center justify-between pb-2 border-b border-fko-border-grey">
                        <span className="text-fko-dark-grey">{isId ? "Bank Tujuan:" : "Beneficiary Bank:"}</span>
                        <span className="font-semibold text-fko-charcoal">FKO Global Bank Indonesia</span>
                      </div>
                      <div className="flex items-center justify-between pb-2 border-b border-fko-border-grey">
                        <span className="text-fko-dark-grey">SWIFT / BIC:</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-fko-charcoal">FKOBIDJAXXX</span>
                          <button
                            type="button"
                            onClick={() => handleCopy("FKOBIDJAXXX", "swift")}
                            className="p-1 text-fko-dark-grey hover:text-fko-charcoal cursor-pointer"
                          >
                            {copiedSwift ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pb-2 border-b border-fko-border-grey">
                        <span className="text-fko-dark-grey">{isId ? "Nomor Rekening / IBAN:" : "Account Number / IBAN:"}</span>
                        <span className="font-mono font-bold text-fko-charcoal">ID04 8808 1234 5678 9012</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-fko-dark-grey">{isId ? "Penerima Manfaat:" : "Beneficiary Name:"}</span>
                        <span className="font-semibold text-fko-charcoal">PT FKO BRAN GLOBAL</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 4. QRIS METHOD */}
              {order.paymentMethod === "qr" && (
                <div className="space-y-5 text-center">
                  <div className="flex items-center justify-between text-left">
                    <div className="flex items-center gap-2">
                      <QrCode className="w-4 h-4 text-fko-charcoal" />
                      <h3 className="text-sm font-semibold text-fko-charcoal">
                        {isId ? "Pembayaran QRIS Demo" : "QRIS Demo Payment"}
                      </h3>
                    </div>
                    {!isChangingMethod && !isPaid && (
                      <button
                        type="button"
                        onClick={() => setIsChangingMethod(true)}
                        className="text-xs text-fko-charcoal underline hover:text-black cursor-pointer"
                      >
                        {isId ? "Ubah Metode" : "Change"}
                      </button>
                    )}
                  </div>

                  <div className="p-6 bg-fko-off-white border border-fko-border-grey rounded-xs inline-block mx-auto text-center space-y-3">
                    <div className="w-44 h-44 bg-white border border-fko-border-grey rounded-xs mx-auto flex flex-col items-center justify-center p-3 text-center">
                      <QrCode className="w-28 h-28 text-fko-charcoal opacity-70" />
                      <span className="text-[10px] uppercase font-bold text-red-600 tracking-wider">
                        DEMO ONLY
                      </span>
                    </div>
                    <p className="text-[11px] text-fko-dark-grey max-w-xs mx-auto">
                      {isId
                        ? "Pola QR statis simulasi portofolio. Tidak dapat dipindai oleh aplikasi perbankan riil."
                        : "Static simulated QR pattern. Cannot be scanned by real banking apps."}
                    </p>
                  </div>
                </div>
              )}

              {/* 5. E-WALLET METHOD */}
              {order.paymentMethod === "e_wallet" && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-fko-charcoal" />
                      <h3 className="text-sm font-semibold text-fko-charcoal">
                        {isId ? "Dompet Digital (E-Wallet Demo)" : "Digital Wallet (E-Wallet Demo)"}
                      </h3>
                    </div>
                    {!isChangingMethod && !isPaid && (
                      <button
                        type="button"
                        onClick={() => setIsChangingMethod(true)}
                        className="text-xs text-fko-charcoal underline hover:text-black cursor-pointer"
                      >
                        {isId ? "Ubah Metode" : "Change"}
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {(["ApplePay", "GoPay", "OVO", "DANA"] as const).map((wallet) => (
                      <button
                        key={wallet}
                        type="button"
                        onClick={() => setSelectedEWallet(wallet)}
                        className={`p-2.5 text-center border rounded-xs text-xs font-medium transition-colors cursor-pointer ${
                          selectedEWallet === wallet
                            ? "bg-fko-charcoal text-white border-fko-charcoal"
                            : "bg-fko-off-white text-fko-dark-grey border-fko-border-grey hover:text-fko-charcoal"
                        }`}
                      >
                        {wallet === "ApplePay" ? "Apple Pay" : `${wallet} Demo`}
                      </button>
                    ))}
                  </div>

                  <div className="p-4 bg-fko-off-white border border-fko-border-grey rounded-xs space-y-1">
                    <span className="text-[11px] uppercase tracking-wider text-fko-dark-grey font-medium">
                      {isId ? "Akun Terdaftar" : "Registered Account"}
                    </span>
                    <p className="font-mono text-base font-semibold text-fko-charcoal">
                      {order.shippingAddress.phone || "+62 812-3456-7890"}
                    </p>
                    <p className="text-[11px] text-fko-dark-grey">
                      {isId
                        ? "Pemberitahuan otorisasi instan dikirimkan ke aplikasi dompet digital simulasi."
                        : "Instant authorization prompt dispatched to simulated digital wallet application."}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Interactive Simulation Controls Box */}
          <div className="bg-white border-2 border-fko-charcoal/20 rounded-xs p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-fko-charcoal" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-fko-charcoal">
                {t("controlPanelTitle")}
              </h3>
            </div>
            <p className="text-xs text-fko-dark-grey leading-relaxed">
              {t("controlPanelDesc")}
            </p>

            {/* Tasteful In-Place Failure Status Indicator */}
            {isFailed && !isPaid && (
              <div className="flex items-center justify-between py-2.5 px-3.5 bg-red-50/90 border border-red-200 rounded-xs text-xs animate-in fade-in duration-200">
                <span className="flex items-center gap-2 text-red-900 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse shrink-0" />
                  {t("failedSimActiveNotice")}
                </span>
                <button
                  type="button"
                  onClick={handleRetryPayment}
                  className="text-xs font-semibold text-red-700 hover:text-red-950 underline cursor-pointer"
                >
                  {t("failedActionRetry")}
                </button>
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                disabled={isProcessing || isPaid || isCancelled || stockBlocked}
                onClick={handleSimulateSuccess}
                className="w-full sm:flex-1 py-3 px-4 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{t("simulateSuccess")}</span>
              </button>

              <button
                type="button"
                disabled={isProcessing || isPaid || isCancelled}
                onClick={handleSimulateFailure}
                className="w-full sm:flex-1 py-3 px-4 bg-white border border-red-300 text-red-700 text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
              >
                <XCircle className="w-4 h-4 text-red-500" />
                <span>{t("simulateFailure")}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Order Summary Sidebar (Right Column) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-fko-border-grey">
              <h2 className="text-xs uppercase tracking-wider font-semibold text-fko-charcoal">
                {tConfirmation("paymentSummary")}
              </h2>
              <span className="text-xs text-fko-dark-grey">
                {order.items.length} {tCommon("items")}
              </span>
            </div>

            {/* Item List Snapshot */}
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {order.items.map((item, idx) => (
                <div key={`${item.variantId}-${idx}`} className="flex items-center gap-3 py-2 border-b border-fko-border-grey/50 last:border-0">
                  <div className="relative w-14 h-16 bg-fko-off-white rounded-xs overflow-hidden shrink-0 border border-fko-border-grey">
                    <Image
                      src={item.imageSrc}
                      alt={item.productName}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-fko-charcoal truncate">
                      {item.productName}
                    </p>
                    <p className="text-[11px] text-fko-dark-grey">
                      {tCommon("size")}: {item.size} • Qty: {item.quantity}
                    </p>
                    <p className="text-xs font-medium text-fko-charcoal mt-0.5">
                      {formatCurrency(item.lineTotal)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pricing Calculation Breakdown */}
            <div className="space-y-2 pt-4 border-t border-fko-border-grey text-xs text-fko-dark-grey">
              <div className="flex items-center justify-between">
                <span>{tConfirmation("subtotal")}</span>
                <span className="font-medium text-fko-charcoal">
                  {formatCurrency(order.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>{tConfirmation("shipping")} ({order.shippingService.name})</span>
                <span className="font-medium text-fko-charcoal">
                  {formatCurrency(order.shippingFee)}
                </span>
              </div>
              <div className="flex items-baseline justify-between pt-3 border-t border-fko-border-grey text-sm font-semibold text-fko-charcoal">
                <span>{tConfirmation("total")}</span>
                <div className="text-right">
                  <span className="font-display font-bold block">
                    {formatCurrency(order.total)}
                  </span>
                  <span className="text-[11px] font-medium text-fko-dark-grey block">
                    ≈ {formatApproximateUSD(order.total)}
                  </span>
                </div>
              </div>
            </div>

            {/* Destination Address Snapshot with Country Display */}
            <div className="pt-4 border-t border-fko-border-grey text-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] uppercase tracking-wider text-fko-dark-grey font-medium">
                  {isId ? "Tujuan Pengiriman" : "Shipping Destination"}
                </span>
                <span className="px-1.5 py-0.5 bg-fko-off-white text-fko-charcoal text-[10px] font-semibold rounded-xs border border-fko-border-grey">
                  {order.shippingAddress.country || "ID"}
                </span>
              </div>
              <p className="font-semibold text-fko-charcoal">
                {order.shippingAddress.recipientName} ({order.shippingAddress.phone})
              </p>
              <p className="text-fko-dark-grey text-[11px] mt-0.5 leading-relaxed">
                {order.shippingAddress.street}
                {order.shippingAddress.district ? `, ${order.shippingAddress.district}` : ""},{" "}
                {order.shippingAddress.city}, {order.shippingAddress.province}{" "}
                {order.shippingAddress.postalCode}, {destinationCountry}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
