"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import Image from "next/image";
import { Link, useRouter } from "@/i18n/routing";
import { useSearchParams } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { products, categories, shippingServices, seedInventory, COUNTRIES } from "@/data";
import { useCart, useAuth, useOrders } from "@/contexts";
import { formatCurrency, formatApproximateUSD } from "@/lib/utils";
import { createOrderTransaction } from "@/lib/services";
import { STORAGE_KEYS, getStorageItem, setStorageItem } from "@/lib/storage";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { appendQueryParams, buildCheckoutTrail } from "@/lib/navigation";
import {
  Inventory,
  Order,
  OrderItemSnapshot,
  ShippingService,
  PaymentMethod,
  Address,
} from "@/types";
import { checkoutSchema, CheckoutFormData } from "@/lib/validations/checkout";
import { toast } from "sonner";
import {
  Zap,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  CreditCard,
  Lock,
  User,
  MapPin,
  QrCode,
  Wallet,
  Banknote,
  CheckCircle2,
  Globe,
  Building2,
  Smartphone,
} from "lucide-react";

function CheckoutContent() {
  const t = useTranslations("checkout");
  const tCommon = useTranslations("common");
  const tPayment = useTranslations("payment");
  const tBag = useTranslations("bag");
  const locale = useLocale() as "id" | "en";
  const isId = locale === "id";
  const router = useRouter();
  const searchParams = useSearchParams();
  const { items: cartItems, clearCart, isHydrated: isCartHydrated } = useCart();
  const { customer, addresses, isAuthenticated } = useAuth();
  const { saveOrder, allOrders, isHydrated: isOrderHydrated } = useOrders();

  const [mounted, setMounted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Form State
  const [formData, setFormData] = useState<CheckoutFormData>({
    recipientName: "",
    email: "",
    country: "ID",
    phone: "",
    street: "",
    district: "Kebayoran Baru",
    city: "Jakarta Selatan",
    province: "DKI Jakarta",
    postalCode: "12190",
    shippingServiceId: "fko-demo-regular",
    paymentMethod: "credit_card",
  });

  const [selectedAddressId, setSelectedAddressId] = useState<string>("");

  useEffect(() => {
    setMounted(true);
  }, []);

  // Autofill if logged in customer
  useEffect(() => {
    if (customer) {
      const defAddr = addresses.find((a) => a.id === customer.defaultAddressId) || addresses[0];
      setFormData((prev) => ({
        ...prev,
        recipientName: customer.displayName || prev.recipientName,
        email: customer.email || prev.email,
        country: defAddr ? defAddr.country || prev.country : prev.country,
        phone: defAddr ? defAddr.phone : prev.phone,
        street: defAddr ? defAddr.street : prev.street,
        district: defAddr ? defAddr.district || prev.district : prev.district,
        city: defAddr ? defAddr.city : prev.city,
        province: defAddr ? defAddr.province : prev.province,
        postalCode: defAddr ? defAddr.postalCode : prev.postalCode,
      }));
      if (defAddr) {
        setSelectedAddressId(defAddr.id);
      }
    }
  }, [customer, addresses]);

  // Handle address selection from customer's saved addresses
  const handleSelectSavedAddress = (addrId: string) => {
    setSelectedAddressId(addrId);
    const target = addresses.find((a) => a.id === addrId);
    if (target) {
      setFormData((prev) => ({
        ...prev,
        recipientName: target.recipientName || prev.recipientName,
        phone: target.phone || prev.phone,
        country: target.country || prev.country,
        street: target.street || prev.street,
        district: target.district || prev.district,
        city: target.city || prev.city,
        province: target.province || prev.province,
        postalCode: target.postalCode || prev.postalCode,
      }));
      // Clear relevant address errors
      setValidationErrors((prev) => {
        const next = { ...prev };
        delete next.country;
        delete next.street;
        delete next.district;
        delete next.city;
        delete next.province;
        delete next.postalCode;
        return next;
      });
    }
  };

  // Determine Checkout Mode: Buy Now vs. Shopping Bag
  const isBuyNow = searchParams.get("buyNow") === "true";
  const buyNowProductId = searchParams.get("productId");
  const buyNowVariantId = searchParams.get("variantId");
  const buyNowQuantity = Math.max(1, parseInt(searchParams.get("quantity") || "1", 10));

  // Build items snapshot list to be ordered
  const checkoutItems: OrderItemSnapshot[] = useMemo(() => {
    if (isBuyNow && buyNowProductId && buyNowVariantId) {
      const p = products.find((prod) => prod.id === buyNowProductId);
      const v = p?.variants.find((variant) => variant.id === buyNowVariantId);
      if (p && v) {
        const color = p.colors.find((c) => c.id === v.colorId);
        return [
          {
            productId: p.id,
            productName: p.name,
            variantId: v.id,
            sku: v.sku,
            size: v.size,
            colorLabel: color ? color.label : { id: "Warna", en: "Color" },
            quantity: buyNowQuantity,
            unitPrice: p.price,
            lineTotal: p.price * buyNowQuantity,
            imageSrc: p.images[0]?.src || "/images/fallback/product-fallback.svg",
          },
        ];
      }
    }

    // Default to regular Shopping Bag
    return cartItems
      .map((item) => {
        const p = products.find((prod) => prod.id === item.productId);
        const v = p?.variants.find((variant) => variant.id === item.variantId);
        if (!p || !v) return null;
        const color = p.colors.find((c) => c.id === v.colorId);
        return {
          productId: p.id,
          productName: p.name,
          variantId: v.id,
          sku: v.sku,
          size: v.size,
          colorLabel: color ? color.label : { id: "Warna", en: "Color" },
          quantity: item.quantity,
          unitPrice: p.price,
          lineTotal: p.price * item.quantity,
          imageSrc: p.images[0]?.src || "/images/fallback/product-fallback.svg",
        };
      })
      .filter((i): i is OrderItemSnapshot => Boolean(i));
  }, [isBuyNow, buyNowProductId, buyNowVariantId, buyNowQuantity, cartItems]);

  const buyNowProduct = useMemo(
    () => (isBuyNow && buyNowProductId ? products.find((p) => p.id === buyNowProductId) : undefined),
    [isBuyNow, buyNowProductId]
  );

  const buyNowCategory = useMemo(
    () => (buyNowProduct ? categories.find((c) => c.id === buyNowProduct.categoryId) : undefined),
    [buyNowProduct]
  );

  const checkoutBreadcrumbItems = useMemo(
    () =>
      buildCheckoutTrail({
        isBuyNow,
        productName: buyNowProduct?.name,
        productSlug: buyNowProduct?.slug,
        categoryName: buyNowCategory ? buyNowCategory.name[isId ? "id" : "en"] : undefined,
        categorySlug: buyNowCategory?.slug,
        labels: {
          home: tCommon("home"),
          shop: tCommon("shop"),
          bag: tBag("title"),
          checkout: t("title"),
        },
      }),
    [isBuyNow, buyNowProduct, buyNowCategory, isId, tCommon, tBag, t]
  );

  const selectedShipping: ShippingService = useMemo(() => {
    return (
      shippingServices.find((s) => s.id === formData.shippingServiceId) || shippingServices[1]
    );
  }, [formData.shippingServiceId]);

  const subtotal = useMemo(() => {
    return checkoutItems.reduce((acc, item) => acc + item.lineTotal, 0);
  }, [checkoutItems]);

  const grandTotal = subtotal + selectedShipping.fee;

  const handleInputChange = (field: keyof CheckoutFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear validation error on change
    if (validationErrors[field]) {
      setValidationErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Handle Order Confirmation
  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Zod Validation
    const validationResult = checkoutSchema.safeParse(formData);
    if (!validationResult.success) {
      const fieldErrors: Record<string, string> = {};
      validationResult.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0].toString()] = err.message;
        }
      });
      setValidationErrors(fieldErrors);
      const firstErrorMessage = validationResult.error.errors[0]?.message;
      toast.error(
        firstErrorMessage ||
          (isId
            ? "Harap lengkapi semua data formulir checkout."
            : "Please complete all checkout form fields.")
      );
      return;
    }

    if (checkoutItems.length === 0) {
      toast.error(
        isId
          ? "Tidak ada item yang dapat diproses untuk checkout."
          : "No items available to process for checkout."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const currentInventory = getStorageItem<Inventory>(
        STORAGE_KEYS.INVENTORY,
        seedInventory
      );

      const existingOrderNumbers = allOrders.map((o: Order) => o.orderNumber);

      const shippingAddressSnapshot: Address = {
        id: `addr-${Date.now()}`,
        label: isId ? "Alamat Pengiriman" : "Shipping Address",
        recipientName: formData.recipientName.trim(),
        phone: formData.phone.trim(),
        street: formData.street.trim(),
        district: formData.district?.trim() || "",
        city: formData.city.trim(),
        province: formData.province.trim(),
        postalCode: formData.postalCode.trim(),
        country: formData.country.trim(),
      };

      const result = createOrderTransaction({
        ownerType: isAuthenticated && customer ? "account" : "guest",
        customerId: isAuthenticated && customer ? customer.id : null,
        contactEmail: formData.email.trim(),
        items: checkoutItems,
        shippingAddress: shippingAddressSnapshot,
        shippingService: selectedShipping,
        paymentMethod: formData.paymentMethod,
        currentInventory,
        existingOrderNumbers,
      });

      if (!result.success) {
        toast.error(result.error || (isId ? "Gagal memproses pesanan." : "Failed to process order."));
        setIsSubmitting(false);
        return;
      }

      // 1. Update Inventory in storage (for COD it is already deducted, for non-COD it remains pending)
      setStorageItem(STORAGE_KEYS.INVENTORY, result.data.inventory);

      // 2. Save order to OrderContext
      saveOrder(result.data.order);

      // 3. Clear Shopping Bag ONLY if this was regular cart checkout
      if (!isBuyNow) {
        clearCart();
      } else if (typeof window !== "undefined") {
        sessionStorage.removeItem("fko:buy_now");
      }

      toast.success(isId ? "Pesanan berhasil dibuat!" : "Order placed successfully!");

      // 4. Route Navigation based on Payment Method:
      // - COD: skips payment simulation, goes directly to confirmation (USER-FLOWS.md §15)
      // - Non-COD: proceeds to payment simulation (/checkout/payment/[orderNumber])
      const contextQuery = {
        from: isBuyNow ? "buy-now" : "checkout",
        productId: isBuyNow ? buyNowProductId : null,
        variantId: isBuyNow ? buyNowVariantId : null,
        quantity: isBuyNow ? String(buyNowQuantity) : null,
      };
      if (formData.paymentMethod === "cod") {
        router.push(
          appendQueryParams(`/checkout/confirmation/${result.data.order.orderNumber}`, contextQuery)
        );
      } else {
        router.push(
          appendQueryParams(`/checkout/payment/${result.data.order.orderNumber}`, contextQuery)
        );
      }
    } catch (err) {
      console.error("Checkout order error:", err);
      toast.error(
        isId
          ? "Terjadi kendala saat memproses pesanan demo."
          : "An error occurred while processing the demo order."
      );
      setIsSubmitting(false);
    }
  };

  // Skeleton during hydration
  if (!mounted || !isCartHydrated || !isOrderHydrated) {
    return (
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6 animate-pulse">
        <div className="h-4 w-48 bg-fko-border-grey/60 rounded-xs" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-white border border-fko-border-grey rounded-xs p-8 h-96" />
          <div className="lg:col-span-5 bg-white border border-fko-border-grey rounded-xs p-6 h-96" />
        </div>
      </main>
    );
  }

  // Empty Cart check (Only for regular cart checkout)
  if (!isBuyNow && checkoutItems.length === 0) {
    return (
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6">
        <Breadcrumb items={checkoutBreadcrumbItems} />

        <div className="bg-white border border-fko-border-grey rounded-xs p-10 text-center space-y-4 max-w-xl mx-auto">
          <ShoppingBag className="w-12 h-12 text-fko-dark-grey mx-auto opacity-50" />
          <h1 className="font-heading font-bold text-xl text-fko-charcoal">
            {t("emptyBagTitle")}
          </h1>
          <p className="text-xs text-fko-dark-grey leading-relaxed">
            {t("emptyBagDesc")}
          </p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-fko-charcoal text-white text-xs uppercase tracking-widest font-semibold rounded-xs hover:bg-black transition-colors"
            >
              <span>{t("exploreCatalog")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6">
      {/* Breadcrumb Navigation */}
      <Breadcrumb items={checkoutBreadcrumbItems} />

      {/* Buy Now Mode Alert Banner */}
      {isBuyNow && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xs flex items-center justify-between text-xs text-amber-950">
          <div className="flex items-center gap-2.5">
            <Zap className="w-4 h-4 text-amber-700 fill-amber-700 shrink-0" />
            <span>
              <strong>{t("buyNowMode")}:</strong>{" "}
              {t("buyNowNotice")}
            </span>
          </div>
        </div>
      )}

      {/* Page Header */}
      <div className="border-b border-fko-border-grey pb-4">
        <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-fko-dark-grey">
          {t("phaseTag")}
        </span>
        <h1 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal tracking-tight mt-1">
          {isBuyNow ? t("directCheckout") : t("orderCheckout")}
        </h1>
        <p className="text-xs text-fko-dark-grey mt-1">
          {t("headerDesc")}
        </p>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Form Sections (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          {/* Section 1: Customer Information */}
          <div className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-fko-border-grey pb-3">
              <h2 className="font-heading font-bold text-sm text-fko-charcoal uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-fko-charcoal text-white text-[11px] flex items-center justify-center font-mono">1</span>
                {t("stepContact")}
              </h2>
              {isAuthenticated && customer && (
                <span className="text-[11px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-xs border border-emerald-200 flex items-center gap-1">
                  <User className="w-3 h-3" /> {t("verifiedAccount")}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1 sm:col-span-2">
                <label htmlFor="checkout-recipientName" className="font-semibold text-fko-charcoal">{t("recipientName")} *</label>
                <input
                  id="checkout-recipientName"
                  name="recipientName"
                  type="text"
                  value={formData.recipientName}
                  onChange={(e) => handleInputChange("recipientName", e.target.value)}
                  placeholder={t("recipientNamePlaceholder")}
                  className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                    validationErrors.recipientName
                      ? "border-red-500 focus:ring-red-500 bg-red-50/20"
                      : "border-fko-border-grey focus:ring-fko-charcoal"
                  }`}
                />
                {validationErrors.recipientName && (
                  <p className="text-[11px] text-red-600 font-medium">{validationErrors.recipientName}</p>
                )}
              </div>

              <div className="space-y-1">
                <label htmlFor="checkout-email" className="font-semibold text-fko-charcoal">{t("email")} *</label>
                <input
                  id="checkout-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder={t("emailPlaceholder")}
                  className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                    validationErrors.email
                      ? "border-red-500 focus:ring-red-500 bg-red-50/20"
                      : "border-fko-border-grey focus:ring-fko-charcoal"
                  }`}
                />
                {validationErrors.email && (
                  <p className="text-[11px] text-red-600 font-medium">{validationErrors.email}</p>
                )}
              </div>

              <div className="space-y-1">
                <label htmlFor="checkout-phone" className="font-semibold text-fko-charcoal">{t("phone")} *</label>
                <input
                  id="checkout-phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder={t("phonePlaceholder")}
                  className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                    validationErrors.phone
                      ? "border-red-500 focus:ring-red-500 bg-red-50/20"
                      : "border-fko-border-grey focus:ring-fko-charcoal"
                  }`}
                />
                <p className="text-[10px] text-fko-dark-grey">
                  {t("phoneHint")}
                </p>
                {validationErrors.phone && (
                  <p className="text-[11px] text-red-600 font-medium">{validationErrors.phone}</p>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Shipping Address */}
          <div className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-fko-border-grey pb-3">
              <h2 className="font-heading font-bold text-sm text-fko-charcoal uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-fko-charcoal text-white text-[11px] flex items-center justify-center font-mono">2</span>
                {t("stepShippingAddress")}
              </h2>
            </div>

            {/* If Customer has saved addresses, display fast selection */}
            {isAuthenticated && addresses.length > 0 && (
              <div className="space-y-2 pb-2">
                <p className="text-[11px] font-semibold text-fko-dark-grey uppercase tracking-wider">
                  {t("useSavedAddress")}:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {addresses.map((addr) => {
                    const isSelected = selectedAddressId === addr.id;
                    return (
                      <button
                        key={addr.id}
                        type="button"
                        onClick={() => handleSelectSavedAddress(addr.id)}
                        className={`text-left p-3 rounded-xs border text-xs transition-colors ${
                          isSelected
                            ? "border-fko-charcoal bg-fko-off-white ring-1 ring-fko-charcoal"
                            : "border-fko-border-grey hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between font-semibold text-fko-charcoal">
                          <span>{addr.label || tCommon("address")}</span>
                          {addr.id === customer?.defaultAddressId && (
                            <span className="text-[10px] text-fko-dark-grey">({tCommon("default")})</span>
                          )}
                        </div>
                        <p className="text-[11px] text-fko-dark-grey line-clamp-1 mt-1">{addr.street}</p>
                        <p className="text-[10px] text-fko-dark-grey mt-0.5">{addr.city}, {addr.province} {addr.postalCode} ({addr.country || "ID"})</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-4 text-xs">
              {/* Country / Region Selector */}
              <div className="space-y-1">
                <label htmlFor="checkout-country" className="font-semibold text-fko-charcoal flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-fko-dark-grey" />
                    <span>{t("country")} *</span>
                  </span>
                  <span className="text-[10px] text-fko-dark-grey font-normal">{t("worldwideShipping")}</span>
                </label>
                <select
                  id="checkout-country"
                  name="country"
                  value={formData.country}
                  onChange={(e) => handleInputChange("country", e.target.value)}
                  className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                    validationErrors.country
                      ? "border-red-500 focus:ring-red-500 bg-red-50/20"
                      : "border-fko-border-grey focus:ring-fko-charcoal"
                  }`}
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {isId ? c.name.id : c.name.en} ({c.code}) — {c.dialCode}
                    </option>
                  ))}
                </select>
                {validationErrors.country && (
                  <p className="text-[11px] text-red-600 font-medium">{validationErrors.country}</p>
                )}
              </div>

              <div className="space-y-1">
                <label htmlFor="checkout-street" className="font-semibold text-fko-charcoal">{t("street")} *</label>
                <textarea
                  id="checkout-street"
                  name="street"
                  rows={2}
                  value={formData.street}
                  onChange={(e) => handleInputChange("street", e.target.value)}
                  placeholder={t("streetPlaceholder")}
                  className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                    validationErrors.street
                      ? "border-red-500 focus:ring-red-500 bg-red-50/20"
                      : "border-fko-border-grey focus:ring-fko-charcoal"
                  }`}
                />
                {validationErrors.street && (
                  <p className="text-[11px] text-red-600 font-medium">{validationErrors.street}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="checkout-district" className="font-semibold text-fko-charcoal">{t("district")}</label>
                  <input
                    id="checkout-district"
                    name="district"
                    type="text"
                    value={formData.district || ""}
                    onChange={(e) => handleInputChange("district", e.target.value)}
                    placeholder={t("districtPlaceholder")}
                    className="w-full p-2.5 bg-fko-off-white border border-fko-border-grey rounded-xs text-xs focus:outline-none focus:ring-1 focus:ring-fko-charcoal"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="checkout-city" className="font-semibold text-fko-charcoal">{t("city")} *</label>
                  <input
                    id="checkout-city"
                    name="city"
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    placeholder={t("cityPlaceholder")}
                    className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                      validationErrors.city
                        ? "border-red-500 focus:ring-red-500 bg-red-50/20"
                        : "border-fko-border-grey focus:ring-fko-charcoal"
                    }`}
                  />
                  {validationErrors.city && (
                    <p className="text-[11px] text-red-600 font-medium">{validationErrors.city}</p>
                  )}
                </div>

                <div className="space-y-1">
                  <label htmlFor="checkout-province" className="font-semibold text-fko-charcoal">{t("province")} *</label>
                  <input
                    id="checkout-province"
                    name="province"
                    type="text"
                    value={formData.province}
                    onChange={(e) => handleInputChange("province", e.target.value)}
                    placeholder={t("provincePlaceholder")}
                    className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                      validationErrors.province
                        ? "border-red-500 focus:ring-red-500 bg-red-50/20"
                        : "border-fko-border-grey focus:ring-fko-charcoal"
                    }`}
                  />
                  {validationErrors.province && (
                    <p className="text-[11px] text-red-600 font-medium">{validationErrors.province}</p>
                  )}
                </div>

                <div className="space-y-1">
                  <label htmlFor="checkout-postalCode" className="font-semibold text-fko-charcoal">{t("postalCode")} *</label>
                  <input
                    id="checkout-postalCode"
                    name="postalCode"
                    type="text"
                    maxLength={10}
                    value={formData.postalCode}
                    onChange={(e) => handleInputChange("postalCode", e.target.value)}
                    placeholder={COUNTRIES.find((c) => c.code === formData.country)?.postalPlaceholder || t("postalCodePlaceholder")}
                    className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                      validationErrors.postalCode
                        ? "border-red-500 focus:ring-red-500 bg-red-50/20"
                        : "border-fko-border-grey focus:ring-fko-charcoal"
                    }`}
                  />
                  {validationErrors.postalCode && (
                    <p className="text-[11px] text-red-600 font-medium">{validationErrors.postalCode}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Shipping Service Selection */}
          <div className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-4">
            <h2 className="font-heading font-bold text-sm text-fko-charcoal uppercase tracking-wider flex items-center gap-2 border-b border-fko-border-grey pb-3">
              <span className="w-5 h-5 rounded-full bg-fko-charcoal text-white text-[11px] flex items-center justify-center font-mono">3</span>
              {t("stepShippingMethod")}
            </h2>

            <div className="space-y-2.5">
              {shippingServices.map((service) => {
                const isSelected = formData.shippingServiceId === service.id;
                return (
                  <label
                    key={service.id}
                    className={`flex items-center justify-between p-3.5 border rounded-xs cursor-pointer transition-all ${
                      isSelected
                        ? "border-fko-charcoal bg-fko-off-white ring-1 ring-fko-charcoal"
                        : "border-fko-border-grey hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shippingService"
                        value={service.id}
                        checked={isSelected}
                        onChange={() => handleInputChange("shippingServiceId", service.id)}
                        className="accent-fko-charcoal w-4 h-4 cursor-pointer"
                      />
                      <Truck className={`w-4 h-4 ${isSelected ? "text-fko-charcoal" : "text-fko-dark-grey"}`} />
                      <div>
                        <p className="text-xs font-semibold text-fko-charcoal">{service.name}</p>
                        <p className="text-[11px] text-fko-dark-grey">
                          {tCommon("estimate")}: {service.estimate[locale]}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-fko-charcoal">
                      {formatCurrency(service.fee)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Section 4: Payment Method Selection */}
          <div className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-4">
            <h2 className="font-heading font-bold text-sm text-fko-charcoal uppercase tracking-wider flex items-center gap-2 border-b border-fko-border-grey pb-3">
              <span className="w-5 h-5 rounded-full bg-fko-charcoal text-white text-[11px] flex items-center justify-center font-mono">4</span>
              {t("stepPaymentMethod")}
            </h2>

            <div className="space-y-2.5">
              {[
                {
                  id: "credit_card" as PaymentMethod,
                  name: tPayment("creditCardTitle"),
                  desc: tPayment("creditCardMethodDesc"),
                  badges: ["VISA", "Mastercard", "AMEX"],
                  icon: CreditCard,
                },
                {
                  id: "paypal" as PaymentMethod,
                  name: tPayment("paypalTitle"),
                  desc: tPayment("paypalMethodDesc"),
                  badges: ["PayPal"],
                  icon: Wallet,
                },
                {
                  id: "bank_transfer" as PaymentMethod,
                  name: tPayment("bankTransferTitle"),
                  desc: tPayment("bankTransferMethodDesc"),
                  badges: ["VA", "SWIFT Wire"],
                  icon: Building2,
                },
                {
                  id: "qr" as PaymentMethod,
                  name: tPayment("qrisTitle"),
                  desc: tPayment("qrisMethodDesc"),
                  badges: ["QRIS"],
                  icon: QrCode,
                },
                {
                  id: "e_wallet" as PaymentMethod,
                  name: tPayment("ewalletTitle"),
                  desc: tPayment("ewalletMethodDesc"),
                  badges: ["Apple Pay", "GoPay"],
                  icon: Smartphone,
                },
                {
                  id: "cod" as PaymentMethod,
                  name: tPayment("codTitle"),
                  desc: tPayment("codMethodDesc"),
                  badges: ["Cash"],
                  icon: Banknote,
                },
              ].map((pm) => {
                const isSelected = formData.paymentMethod === pm.id;
                const IconComponent = pm.icon;
                return (
                  <label
                    key={pm.id}
                    className={`flex items-start gap-3.5 p-3.5 border rounded-xs cursor-pointer transition-all ${
                      isSelected
                        ? "border-fko-charcoal bg-fko-off-white ring-1 ring-fko-charcoal"
                        : "border-fko-border-grey hover:bg-white"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={pm.id}
                      checked={isSelected}
                      onChange={() => handleInputChange("paymentMethod", pm.id)}
                      className="accent-fko-charcoal w-4 h-4 mt-0.5 cursor-pointer"
                    />
                    <IconComponent className={`w-4 h-4 mt-0.5 ${isSelected ? "text-fko-charcoal" : "text-fko-dark-grey"}`} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-fko-charcoal">{pm.name}</p>
                        <div className="flex items-center gap-1">
                          {pm.badges.map((b) => (
                            <span
                              key={b}
                              className="px-1.5 py-0.5 bg-fko-off-white text-fko-charcoal text-[9px] font-bold tracking-wider rounded-xs border border-fko-border-grey"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-[11px] text-fko-dark-grey mt-0.5">{pm.desc}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary Sidebar (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-fko-border-grey rounded-xs p-6 space-y-6 sticky top-24">
            <h2 className="font-heading font-bold text-sm text-fko-charcoal uppercase tracking-wider border-b border-fko-border-grey pb-3 flex items-center justify-between">
              <span>{t("orderSummary")}</span>
              <span className="text-xs font-normal text-fko-dark-grey lowercase">
                ({checkoutItems.length} {tCommon("items")})
              </span>
            </h2>

            {/* Item List Preview */}
            <div className="space-y-3.5 max-h-72 overflow-y-auto pr-1">
              {checkoutItems.map((item) => (
                <div key={item.variantId} className="flex gap-3 text-xs">
                  <div className="relative w-14 h-18 bg-fko-off-white border border-fko-border-grey rounded-xs shrink-0 overflow-hidden">
                    <Image
                      src={item.imageSrc}
                      alt={item.productName}
                      fill
                      sizes="56px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="font-semibold text-fko-charcoal truncate">{item.productName}</p>
                    <p className="text-[11px] text-fko-dark-grey">
                      {item.colorLabel[locale] || item.colorLabel.id} • {tCommon("size")}: {item.size}
                    </p>
                    <p className="text-[11px] text-fko-dark-grey">
                      {item.quantity} × {formatCurrency(item.unitPrice)}
                    </p>
                  </div>
                  <span className="font-semibold text-fko-charcoal text-xs whitespace-nowrap">
                    {formatCurrency(item.lineTotal)}
                  </span>
                </div>
              ))}
            </div>

            {/* Cost Breakdown */}
            <div className="border-t border-fko-border-grey pt-4 space-y-2 text-xs">
              <div className="flex items-center justify-between text-fko-dark-grey">
                <span>{t("subtotal")}</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-fko-dark-grey">
                <span>{t("shipping")} ({selectedShipping.name})</span>
                <span>{formatCurrency(selectedShipping.fee)}</span>
              </div>
              <div className="pt-3 border-t border-fko-border-grey flex items-baseline justify-between text-base">
                <div>
                  <span className="font-heading font-bold text-fko-charcoal block">{t("total")}</span>
                  <span className="text-[10px] text-fko-dark-grey font-medium block">
                    {t("globalCurrencyNotice")}
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-heading font-bold text-lg text-fko-charcoal block">
                    {formatCurrency(grandTotal)}
                  </span>
                  <span className="text-[11px] font-semibold text-fko-dark-grey block mt-0.5">
                    ≈ {formatApproximateUSD(grandTotal)}
                  </span>
                </div>
              </div>
            </div>

            {/* Submit Action */}
            <div className="space-y-3 pt-2">
              <button
                type="submit"
                disabled={isSubmitting || checkoutItems.length === 0}
                className="w-full py-4 px-6 bg-fko-charcoal text-white text-xs uppercase tracking-widest font-bold rounded-xs hover:bg-black transition-colors flex items-center justify-center gap-2 shadow-xs disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>
                  {isSubmitting
                    ? t("processing")
                    : formData.paymentMethod === "cod"
                    ? t("confirmOrderCod")
                    : t("confirmAndPay")}
                </span>
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-fko-dark-grey text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-fko-charcoal shrink-0" />
                <span>{t("disclosure")}</span>
              </div>
            </div>
          </div>
        </div>
      </form>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6 animate-pulse">
          <div className="h-4 w-48 bg-fko-border-grey/60 rounded-xs" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 bg-white border border-fko-border-grey rounded-xs p-8 h-96" />
            <div className="lg:col-span-5 bg-white border border-fko-border-grey rounded-xs p-6 h-96" />
          </div>
        </main>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
