"use client";

import React, { useState, useEffect } from "react";
import { Link, useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { useAuth } from "@/contexts";
import { registerSchema } from "@/lib/validations/account";
import { toast } from "sonner";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { buildAuthTrail } from "@/lib/navigation";
import {
  UserPlus,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
  UserCheck,
} from "lucide-react";

export function RegisterClient() {
  const t = useTranslations("account");
  const tCommon = useTranslations("common");
  const tVal = useTranslations("validation");
  const router = useRouter();
  const { isAuthenticated, customer, isHydrated, register, signOut } = useAuth();

  const [mounted, setMounted] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setAuthError(null);

    const parsed = registerSchema.safeParse({ displayName, email });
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

    const result = register(parsed.data.displayName, parsed.data.email);
    if (!result.success) {
      setAuthError(t("emailAlreadyExistsError"));
      return;
    }

    toast.success(t("registerSuccessToast", { name: parsed.data.displayName }));
    router.push("/account");
  };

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
        items={buildAuthTrail("register", {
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
                FKO • {t("register")}
              </span>
              <h1 className="font-heading font-bold text-2xl text-fko-charcoal tracking-tight">
                {t("registerTitle")}
              </h1>
              <p className="text-xs text-fko-dark-grey leading-relaxed">
                {t("registerDesc")}
              </p>
            </div>

            {/* Passwordless Disclosure Banner (D-14) */}
            <div className="p-3.5 bg-fko-off-white border border-fko-border-grey rounded-xs flex items-start gap-2.5 text-xs text-fko-dark-grey">
              <ShieldCheck className="w-4 h-4 text-fko-charcoal shrink-0 mt-0.5" />
              <p className="leading-relaxed">{t("passwordlessDisclosure")}</p>
            </div>

            {/* Register Form (Name + Email only — No password field per D-14) */}
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="space-y-1.5 text-xs">
                <label htmlFor="register-name" className="font-semibold text-fko-charcoal block">
                  {t("displayName")} *
                </label>
                <input
                  id="register-name"
                  name="displayName"
                  type="text"
                  autoComplete="name"
                  value={displayName}
                  onChange={(e) => {
                    setDisplayName(e.target.value);
                    if (errors.displayName) {
                      setErrors((prev) => ({ ...prev, displayName: "" }));
                    }
                  }}
                  placeholder={t("displayNamePlaceholder")}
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

              <div className="space-y-1.5 text-xs">
                <label htmlFor="register-email" className="font-semibold text-fko-charcoal block">
                  {t("email")} *
                </label>
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: "" }));
                    }
                    if (authError) setAuthError(null);
                  }}
                  placeholder={t("emailPlaceholder")}
                  className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                    errors.email || authError
                      ? "border-red-500 focus:ring-red-500 bg-red-50/20"
                      : "border-fko-border-grey focus:ring-fko-charcoal"
                  }`}
                />
                {errors.email && (
                  <p className="text-[11px] text-red-600 font-medium">{errors.email}</p>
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
                    href="/sign-in"
                    className="inline-flex items-center gap-1 font-semibold text-red-700 hover:text-red-950 underline pl-6"
                  >
                    <span>{t("signInLink")}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 bg-fko-charcoal text-white text-xs uppercase tracking-widest font-semibold rounded-xs hover:bg-black transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>{t("registerButton")}</span>
              </button>
            </form>

            {/* Sign In Link */}
            <div className="pt-4 border-t border-fko-border-grey text-center text-xs text-fko-dark-grey">
              <span>{t("alreadyHaveAccount")} </span>
              <Link
                href="/sign-in"
                className="font-semibold text-fko-charcoal underline hover:text-black"
              >
                {t("signInLink")}
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

