"use client";

import React, { useState, useEffect } from "react";
import { Link, useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { useAuth } from "@/contexts";
import { signInSchema } from "@/lib/validations/account";
import { toast } from "sonner";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { buildAuthTrail } from "@/lib/navigation";
import {
  UserCheck,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
  User,
} from "lucide-react";

export function SignInClient() {
  const t = useTranslations("account");
  const tCommon = useTranslations("common");
  const tVal = useTranslations("validation");
  const router = useRouter();
  const { isAuthenticated, customer, isHydrated, signIn, signOut } = useAuth();
  // TEMP DISABLED DEMO: signInAsDemo destructured from useAuth()

  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFieldError(null);
    setAuthError(null);

    const parsed = signInSchema.safeParse({ email });
    if (!parsed.success) {
      const code = parsed.error.errors[0]?.message || "invalidEmail";
      setFieldError(tVal(code as "invalidEmail"));
      return;
    }

    const result = signIn(parsed.data.email);
    if (!result.success) {
      setAuthError(t("emailNotFoundError"));
      return;
    }

    toast.success(t("signInSuccessToast", { name: parsed.data.email }));
    router.push("/account");
  };

  /* TEMP DISABLED DEMO:
  const handleUseDemoAccount = () => {
    signInAsDemo();
    toast.success(t("signInSuccessToast", { name: "Demo Shopper" }));
    router.push("/account");
  };
  */

  if (!mounted || !isHydrated) {
    return (
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6 animate-pulse">
        <div className="h-4 w-40 bg-fko-border-grey/60 rounded-xs" />
        <div className="max-w-md mx-auto h-96 bg-white border border-fko-border-grey rounded-xs" />
      </main>
    );
  }

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6">
      {/* Breadcrumb Navigation */}
      <Breadcrumb
        items={buildAuthTrail("sign-in", {
          home: tCommon("home"),
          account: t("title"),
          signIn: t("signIn"),
          register: t("register"),
        })}
      />

      <div className="max-w-md mx-auto">
        {isAuthenticated && customer ? (
          <div className="bg-white border border-fko-border-grey rounded-xs p-8 space-y-6 text-center shadow-xs">
            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center">
              <UserCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h1 className="font-heading font-bold text-xl text-fko-charcoal">
                {t("alreadySignedInTitle")}
              </h1>
              <p className="text-xs text-fko-dark-grey">
                {t("alreadySignedInDesc", {
                  name: customer.displayName,
                  email: customer.email,
                })}
              </p>
            </div>
            <div className="space-y-2.5 pt-2">
              <Link
                href="/account"
                className="w-full py-3 px-4 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-black transition-colors flex items-center justify-center gap-2"
              >
                <span>{t("goToAccount")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  signOut();
                  toast.info(t("signOutToast"));
                }}
                className="w-full py-2.5 px-4 bg-white border border-fko-border-grey text-fko-dark-grey text-xs font-medium rounded-xs hover:bg-fko-off-white transition-colors cursor-pointer"
              >
                {t("signOut")}
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-fko-border-grey rounded-xs p-6 sm:p-8 space-y-6 shadow-xs">
            {/* Header */}
            <div className="space-y-1.5 border-b border-fko-border-grey pb-5">
              <span className="text-[10px] uppercase font-bold tracking-[0.22em] text-fko-dark-grey block">
                FKO • {t("signIn")}
              </span>
              <h1 className="font-heading font-bold text-2xl text-fko-charcoal tracking-tight">
                {t("signInTitle")}
              </h1>
              <p className="text-xs text-fko-dark-grey leading-relaxed">
                {t("signInDesc")}
              </p>
            </div>

            {/* Passwordless Disclosure Banner (D-14) */}
            <div className="p-3.5 bg-fko-off-white border border-fko-border-grey rounded-xs flex items-start gap-2.5 text-xs text-fko-dark-grey">
              <ShieldCheck className="w-4 h-4 text-fko-charcoal shrink-0 mt-0.5" />
              <p className="leading-relaxed">{t("passwordlessDisclosure")}</p>
            </div>

            {/* Sign In Form (Email only — No password field per D-14) */}
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="space-y-1.5 text-xs">
                <label htmlFor="sign-in-email" className="font-semibold text-fko-charcoal block">
                  {t("email")} *
                </label>
                <input
                  id="sign-in-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldError) setFieldError(null);
                    if (authError) setAuthError(null);
                  }}
                  placeholder={t("emailPlaceholder")}
                  className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                    fieldError || authError
                      ? "border-red-500 focus:ring-red-500 bg-red-50/20"
                      : "border-fko-border-grey focus:ring-fko-charcoal"
                  }`}
                />
                {fieldError && (
                  <p className="text-[11px] text-red-600 font-medium">{fieldError}</p>
                )}
              </div>

              {authError && (
                <div
                  role="alert"
                  className="p-3 bg-red-50 border border-red-200 rounded-xs text-xs text-red-900 space-y-1.5"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{authError}</span>
                  </div>
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-1 font-semibold text-red-700 hover:text-red-950 underline pl-6"
                  >
                    <span>{t("createAccountLink")}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 bg-fko-charcoal text-white text-xs uppercase tracking-widest font-semibold rounded-xs hover:bg-black transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>{t("signInButton")}</span>
              </button>
            </form>

            {/* TEMP DISABLED DEMO: Divider & Instant Demo Account Button
            <div className="relative py-1">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-fko-border-grey" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-widest">
                <span className="bg-white px-2 text-fko-dark-grey font-semibold">Demo</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={handleUseDemoAccount}
                className="w-full py-3 px-4 bg-white border border-fko-charcoal text-fko-charcoal text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-fko-off-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                <span>{t("useDemoAccount")}</span>
              </button>
              <p className="text-[11px] text-center text-fko-dark-grey">
                {t("demoAccountHint")}
              </p>
            </div>
            */}

            {/* Register Link */}
            <div className="pt-4 border-t border-fko-border-grey text-center text-xs text-fko-dark-grey">
              <span>{t("noAccountYet")} </span>
              <Link
                href="/register"
                className="font-semibold text-fko-charcoal underline hover:text-black"
              >
                {t("createAccountLink")}
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

