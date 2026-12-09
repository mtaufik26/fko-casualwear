"use client";

import React, { useState, useEffect } from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { useAuth, useOrders, useWishlist } from "@/contexts";
import { profileSchema } from "@/lib/validations/account";
// TEMP DISABLED DEMO: import { resetAllDemoData } from "@/lib/storage";
// TEMP DISABLED DEMO: import { useEscapeKey } from "@/lib/use-escape-key";
import { AccountNav } from "@/components/account/account-nav";
import { toast } from "sonner";
import {
  ChevronRight,
  User,
  MapPin,
  Package,
  Heart,
  ShieldCheck,
  ArrowRight,
  Check,
} from "lucide-react";
// TEMP DISABLED DEMO: import { RotateCcw, AlertTriangle, X } from "lucide-react";

export function AccountClient() {
  const t = useTranslations("account");
  const tCommon = useTranslations("common");
  // TEMP DISABLED DEMO: const tDemo = useTranslations("demo");
  const tVal = useTranslations("validation");
  const {
    customer,
    addresses,
    isAuthenticated,
    isHydrated: isAuthHydrated,
    // TEMP DISABLED DEMO: signInAsDemo,
    updateProfile,
  } = useAuth();
  const { orders, isHydrated: isOrdersHydrated } = useOrders();
  const { items: wishlistItems } = useWishlist();

  const [mounted, setMounted] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [profileError, setProfileError] = useState<string | null>(null);
  /* TEMP DISABLED DEMO:
  const [showResetModal, setShowResetModal] = useState(false);

  useEscapeKey(showResetModal, () => setShowResetModal(false));
  */

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (customer) {
      setDisplayName(customer.displayName);
      setEmail(customer.email);
    }
  }, [customer]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setProfileError(null);

    const parsed = profileSchema.safeParse({ displayName, email });
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.errors.forEach((err) => {
        const key = err.path[0]?.toString();
        const code = err.message;
        if (key) {
          nextErrors[key] = tVal(code as "invalidEmail");
        }
      });
      setErrors(nextErrors);
      return;
    }

    const ok = updateProfile({
      displayName: parsed.data.displayName,
      email: parsed.data.email,
    });

    if (!ok) {
      setProfileError(t("profileEmailTakenError"));
      return;
    }

    toast.success(t("profileUpdatedToast"));
  };

  /* TEMP DISABLED DEMO:
  const handleConfirmResetDemo = () => {
    resetAllDemoData();
    setShowResetModal(false);
    toast.success(tDemo("resetSuccess"));
    window.location.reload();
  };
  */

  if (!mounted || !isAuthHydrated || !isOrdersHydrated) {
    return (
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6 animate-pulse">
        <div className="h-4 w-36 bg-fko-border-grey/60 rounded-xs" />
        <div className="h-12 bg-white border border-fko-border-grey rounded-xs" />
        <div className="h-72 bg-white border border-fko-border-grey rounded-xs" />
      </main>
    );
  }

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-fko-dark-grey overflow-x-auto whitespace-nowrap"
      >
        <Link href="/" className="hover:text-fko-charcoal transition-colors">
          {tCommon("home")}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="font-semibold text-fko-charcoal">{t("title")}</span>
      </nav>

      {/* Page Header */}
      <div className="border-b border-fko-border-grey pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-fko-dark-grey block">
            FKO • {t("profile")}
          </span>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal tracking-tight mt-1">
            {t("title")}
          </h1>
          <p className="text-xs text-fko-dark-grey mt-1">
            {t("simulationNotice")}
          </p>
        </div>
      </div>

      {!isAuthenticated || !customer ? (
        /* Unauthenticated Guest Gate */
        <div className="max-w-xl mx-auto bg-white border border-fko-border-grey rounded-xs p-8 space-y-6 text-center shadow-xs">
          <div className="w-12 h-12 mx-auto rounded-full bg-fko-off-white border border-fko-border-grey flex items-center justify-center text-fko-charcoal">
            <User className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-fko-charcoal">
              {t("guestGateTitle")}
            </h2>
            <p className="text-xs text-fko-dark-grey leading-relaxed">
              {t("guestGateDesc")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <Link
              href="/sign-in"
              className="w-full sm:w-auto px-6 py-3 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-black transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>{t("signIn")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {/* TEMP DISABLED DEMO:
            <button
              type="button"
              onClick={() => {
                signInAsDemo();
                toast.success(t("signInSuccessToast", { name: "Demo Shopper" }));
              }}
              className="w-full sm:w-auto px-5 py-3 bg-white border border-fko-charcoal text-fko-charcoal text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-fko-off-white transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <User className="w-4 h-4" />
              <span>{t("useDemoAccount")}</span>
            </button>
            */}
          </div>

          <div className="pt-4 border-t border-fko-border-grey space-y-2 text-xs text-fko-dark-grey">
            <p>{t("guestOrderNotice")}</p>
            <Link
              href="/orders"
              className="inline-flex items-center gap-1.5 font-semibold text-fko-charcoal underline hover:text-black"
            >
              <Package className="w-3.5 h-3.5" />
              <span>{t("viewGuestOrders")}</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <AccountNav />

          {/* Summary Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              href="/orders"
              className="bg-white border border-fko-border-grey rounded-xs p-5 hover:border-fko-charcoal transition-colors flex items-center justify-between group"
            >
              <div>
                <p className="text-[11px] uppercase tracking-wider text-fko-dark-grey font-medium">
                  {t("statOrders")}
                </p>
                <p className="font-heading font-bold text-2xl text-fko-charcoal mt-1">
                  {orders.length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-fko-off-white border border-fko-border-grey flex items-center justify-center text-fko-charcoal group-hover:bg-fko-charcoal group-hover:text-white transition-colors">
                <Package className="w-5 h-5" />
              </div>
            </Link>

            <Link
              href="/account/addresses"
              className="bg-white border border-fko-border-grey rounded-xs p-5 hover:border-fko-charcoal transition-colors flex items-center justify-between group"
            >
              <div>
                <p className="text-[11px] uppercase tracking-wider text-fko-dark-grey font-medium">
                  {t("statAddresses")}
                </p>
                <p className="font-heading font-bold text-2xl text-fko-charcoal mt-1">
                  {addresses.length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-fko-off-white border border-fko-border-grey flex items-center justify-center text-fko-charcoal group-hover:bg-fko-charcoal group-hover:text-white transition-colors">
                <MapPin className="w-5 h-5" />
              </div>
            </Link>

            <Link
              href="/wishlist"
              className="bg-white border border-fko-border-grey rounded-xs p-5 hover:border-fko-charcoal transition-colors flex items-center justify-between group"
            >
              <div>
                <p className="text-[11px] uppercase tracking-wider text-fko-dark-grey font-medium">
                  {t("statWishlist")}
                </p>
                <p className="font-heading font-bold text-2xl text-fko-charcoal mt-1">
                  {wishlistItems.length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-fko-off-white border border-fko-border-grey flex items-center justify-center text-fko-charcoal group-hover:bg-fko-charcoal group-hover:text-white transition-colors">
                <Heart className="w-5 h-5" />
              </div>
            </Link>
          </div>

          {/* Profile Form + Reset Demo Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Profile Information Form */}
            <div className="lg:col-span-12 max-w-2xl bg-white border border-fko-border-grey rounded-xs p-6 space-y-5">
              <div className="flex items-center gap-2 border-b border-fko-border-grey pb-3">
                <User className="w-4 h-4 text-fko-charcoal" />
                <h2 className="font-heading font-bold text-sm uppercase tracking-wider text-fko-charcoal">
                  {t("profileSectionTitle")}
                </h2>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs" noValidate>
                <div className="space-y-1.5">
                  <label htmlFor="profile-name" className="font-semibold text-fko-charcoal block">
                    {t("displayName")} *
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    value={displayName}
                    onChange={(e) => {
                      setDisplayName(e.target.value);
                      if (errors.displayName) setErrors((p) => ({ ...p, displayName: "" }));
                    }}
                    className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                      errors.displayName
                        ? "border-red-500 focus:ring-red-500 bg-red-50/20"
                        : "border-fko-border-grey focus:ring-fko-charcoal"
                    }`}
                  />
                  {errors.displayName && (
                    <p className="text-[11px] text-red-600 font-medium">{errors.displayName}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="profile-email" className="font-semibold text-fko-charcoal block">
                    {t("email")} *
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: "" }));
                      if (profileError) setProfileError(null);
                    }}
                    className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                      errors.email || profileError
                        ? "border-red-500 focus:ring-red-500 bg-red-50/20"
                        : "border-fko-border-grey focus:ring-fko-charcoal"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-red-600 font-medium">{errors.email}</p>
                  )}
                  {profileError && (
                    <p className="text-[11px] text-red-600 font-medium">{profileError}</p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-black transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{t("saveProfile")}</span>
                  </button>
                </div>
              </form>

              <div className="pt-4 border-t border-fko-border-grey flex items-start gap-2 text-[11px] text-fko-dark-grey">
                <ShieldCheck className="w-4 h-4 text-fko-charcoal shrink-0 mt-0.5" />
                <span>{t("passwordlessDisclosure")}</span>
              </div>
            </div>

            {/* TEMP DISABLED DEMO: Reset Demo Data Controls & Confirmation Modal (D-17, QA Scenario 17)
            <div className="lg:col-span-5 bg-white border border-fko-border-grey rounded-xs p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-fko-border-grey pb-3">
                <RotateCcw className="w-4 h-4 text-fko-charcoal" />
                <h2 className="font-heading font-bold text-sm uppercase tracking-wider text-fko-charcoal">
                  {t("resetDemoTitle")}
                </h2>
              </div>
              <p className="text-xs text-fko-dark-grey leading-relaxed">
                {t("resetDemoDesc")}
              </p>
              <button
                type="button"
                onClick={() => setShowResetModal(true)}
                className="w-full py-2.5 px-4 bg-white border border-red-300 text-red-700 text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-red-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t("resetDemoData")}</span>
              </button>
            </div>
            */}
          </div>
        </div>
      )}

      {/* TEMP DISABLED DEMO: Reset Demo Confirmation Modal
      {showResetModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
        >
          <div className="bg-white border border-fko-border-grey rounded-xs max-w-md w-full p-6 space-y-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 text-red-700">
                <div className="w-9 h-9 rounded-full bg-red-50 border border-red-200 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 id="reset-modal-title" className="font-heading font-bold text-base text-fko-charcoal">
                  {t("resetDialogTitle")}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="p-1 text-fko-dark-grey hover:text-fko-charcoal cursor-pointer"
                aria-label={tCommon("close")}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-fko-dark-grey leading-relaxed">
              {tDemo("resetConfirm")}
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-fko-border-grey">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="px-4 py-2 bg-white border border-fko-border-grey text-fko-dark-grey text-xs font-medium rounded-xs hover:bg-fko-off-white transition-colors cursor-pointer"
              >
                {tCommon("cancel")}
              </button>
              <button
                type="button"
                onClick={handleConfirmResetDemo}
                className="px-4 py-2 bg-red-600 text-white text-xs font-semibold rounded-xs hover:bg-red-700 transition-colors cursor-pointer"
              >
                {t("resetDialogConfirm")}
              </button>
            </div>
          </div>
        </div>
      )}
      */}
    </main>
  );
}

