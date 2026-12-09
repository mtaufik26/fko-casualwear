"use client";

import React from "react";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { useAuth } from "@/contexts";
import { User, MapPin, Package, LogOut } from "lucide-react";
import { toast } from "sonner";

export function AccountNav() {
  const t = useTranslations("account");
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, customer, signOut } = useAuth();

  const handleSignOut = () => {
    signOut();
    toast.info(t("signOutToast"));
    router.push("/sign-in");
  };

  const navItems = [
    {
      href: "/account",
      label: t("profile"),
      icon: User,
      active: pathname === "/account",
    },
    {
      href: "/account/addresses",
      label: t("addresses"),
      icon: MapPin,
      active: pathname.startsWith("/account/addresses"),
    },
    {
      href: "/orders",
      label: t("orders"),
      icon: Package,
      active: pathname.startsWith("/orders"),
    },
  ];

  return (
    <div className="border-b border-fko-border-grey pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <nav aria-label="Account sections" className="flex flex-wrap items-center gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xs border transition-colors ${
                item.active
                  ? "bg-fko-charcoal text-white border-fko-charcoal"
                  : "bg-white text-fko-dark-grey border-fko-border-grey hover:border-fko-charcoal hover:text-fko-charcoal"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {isAuthenticated && customer && (
        <div className="flex items-center justify-between sm:justify-end gap-3 text-xs">
          <span className="text-fko-dark-grey truncate max-w-[200px]">
            {customer.email}
          </span>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-700 bg-red-50/70 border border-red-200 rounded-xs hover:bg-red-100 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t("signOut")}</span>
          </button>
        </div>
      )}
    </div>
  );
}

