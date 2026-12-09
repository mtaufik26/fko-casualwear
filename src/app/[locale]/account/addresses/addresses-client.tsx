"use client";

import React, { useState, useEffect } from "react";
import { Link } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import { useAuth } from "@/contexts";
import { COUNTRIES } from "@/data";
import { Address } from "@/types";
import { addressSchema, AddressFormData } from "@/lib/validations/account";
import { useEscapeKey } from "@/lib/use-escape-key";
import { AccountNav } from "@/components/account/account-nav";
import { toast } from "sonner";
import {
  ChevronRight,
  MapPin,
  Plus,
  Edit2,
  Trash2,
  Star,
  Globe,
  User,
  ArrowRight,
  X,
  AlertTriangle,
} from "lucide-react";

const EMPTY_FORM: AddressFormData = {
  label: "",
  recipientName: "",
  country: "ID",
  phone: "",
  street: "",
  district: "",
  city: "",
  province: "",
  postalCode: "",
  notes: "",
};

export function AddressesClient() {
  const t = useTranslations("account");
  const tCheckout = useTranslations("checkout");
  const tCommon = useTranslations("common");
  const tVal = useTranslations("validation");
  const locale = useLocale() as "id" | "en";
  const isId = locale === "id";

  const {
    customer,
    addresses,
    isAuthenticated,
    isHydrated,
    // TEMP DISABLED DEMO: signInAsDemo,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
  } = useAuth();

  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [formData, setFormData] = useState<AddressFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [deletingAddress, setDeletingAddress] = useState<Address | null>(null);

  useEscapeKey(isModalOpen, () => setIsModalOpen(false));
  useEscapeKey(Boolean(deletingAddress), () => setDeletingAddress(null));

  useEffect(() => {
    setMounted(true);
  }, []);

  const openAddModal = () => {
    setEditingAddress(null);
    setFormData({
      ...EMPTY_FORM,
      recipientName: customer?.displayName || "",
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (addr: Address) => {
    setEditingAddress(addr);
    setFormData({
      label: addr.label || "",
      recipientName: addr.recipientName,
      country: addr.country || "ID",
      phone: addr.phone,
      street: addr.street,
      district: addr.district || "",
      city: addr.city,
      province: addr.province,
      postalCode: addr.postalCode,
      notes: addr.notes || "",
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleFieldChange = (field: keyof AddressFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = addressSchema.safeParse(formData);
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

    if (editingAddress) {
      updateAddress({
        ...editingAddress,
        ...parsed.data,
      });
      toast.success(t("addressUpdatedToast"));
    } else {
      addAddress(parsed.data);
      toast.success(t("addressSavedToast"));
    }

    setIsModalOpen(false);
    setEditingAddress(null);
  };

  const handleSetDefault = (addrId: string) => {
    if (setDefaultAddress(addrId)) {
      toast.success(t("defaultAddressToast"));
    }
  };

  const handleConfirmDelete = () => {
    if (!deletingAddress) return;
    if (deleteAddress(deletingAddress.id)) {
      toast.success(t("addressDeletedToast"));
    }
    setDeletingAddress(null);
  };

  if (!mounted || !isHydrated) {
    return (
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16 space-y-5 sm:space-y-6 animate-pulse">
        <div className="h-4 w-48 bg-fko-border-grey/60 rounded-xs" />
        <div className="h-12 bg-white border border-fko-border-grey rounded-xs" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-48 bg-white border border-fko-border-grey rounded-xs" />
          <div className="h-48 bg-white border border-fko-border-grey rounded-xs" />
        </div>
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
        <Link href="/account" className="hover:text-fko-charcoal transition-colors">
          {t("title")}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="font-semibold text-fko-charcoal">{t("addresses")}</span>
      </nav>

      {/* Header */}
      <div className="border-b border-fko-border-grey pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-fko-dark-grey block">
            FKO • {t("addresses")}
          </span>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal tracking-tight mt-1">
            {t("addressesTitle")}
          </h1>
          <p className="text-xs text-fko-dark-grey mt-1">
            {t("addressesDesc")}
          </p>
        </div>

        {isAuthenticated && customer && (
          <button
            type="button"
            onClick={openAddModal}
            className="px-5 py-2.5 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-black transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t("addAddress")}</span>
          </button>
        )}
      </div>

      {!isAuthenticated || !customer ? (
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
        </div>
      ) : (
        <div className="space-y-8">
          <AccountNav />

          {addresses.length === 0 ? (
            <div className="bg-white border border-fko-border-grey rounded-xs p-10 text-center space-y-4 max-w-xl mx-auto">
              <MapPin className="w-10 h-10 text-fko-dark-grey mx-auto opacity-60" />
              <div className="space-y-1">
                <h2 className="font-heading font-bold text-lg text-fko-charcoal">
                  {t("emptyAddressesTitle")}
                </h2>
                <p className="text-xs text-fko-dark-grey leading-relaxed">
                  {t("emptyAddressesDesc")}
                </p>
              </div>
              <button
                type="button"
                onClick={openAddModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-black transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t("addAddress")}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {addresses.map((addr) => {
                const isDefault = customer.defaultAddressId === addr.id;
                const countryObj = COUNTRIES.find((c) => c.code === (addr.country || "ID"));
                const countryLabel = countryObj
                  ? isId
                    ? countryObj.name.id
                    : countryObj.name.en
                  : addr.country || "ID";

                return (
                  <div
                    key={addr.id}
                    className={`bg-white border rounded-xs p-6 flex flex-col justify-between gap-4 transition-colors ${
                      isDefault
                        ? "border-fko-charcoal ring-1 ring-fko-charcoal/20"
                        : "border-fko-border-grey"
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-heading font-bold text-sm text-fko-charcoal">
                            {addr.label || tCommon("address")}
                          </span>
                          {isDefault && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-fko-charcoal text-white text-[10px] font-semibold uppercase tracking-wider rounded-xs">
                              <Star className="w-2.5 h-2.5 fill-white" />
                              <span>{t("defaultAddress")}</span>
                            </span>
                          )}
                        </div>
                        <span className="px-2 py-0.5 bg-fko-off-white border border-fko-border-grey text-[10px] font-semibold text-fko-charcoal rounded-xs shrink-0">
                          {addr.country || "ID"}
                        </span>
                      </div>

                      <div className="text-xs space-y-1 text-fko-dark-grey">
                        <p className="font-semibold text-fko-charcoal">{addr.recipientName}</p>
                        <p className="text-fko-dark-grey">{addr.phone}</p>
                        <p className="leading-relaxed pt-1">
                          {addr.street}
                          {addr.district ? `, ${addr.district}` : ""}
                          <br />
                          {addr.city}, {addr.province} {addr.postalCode}
                          <br />
                          <span className="font-medium text-fko-charcoal">{countryLabel}</span>
                        </p>
                        {addr.notes && (
                          <p className="text-[11px] text-fko-dark-grey italic pt-1">
                            {addr.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-fko-border-grey flex flex-wrap items-center justify-between gap-2 text-xs">
                      {!isDefault ? (
                        <button
                          type="button"
                          onClick={() => handleSetDefault(addr.id)}
                          className="text-xs font-medium text-fko-charcoal hover:underline cursor-pointer"
                        >
                          {t("setAsDefault")}
                        </button>
                      ) : (
                        <span className="text-[11px] text-fko-dark-grey" />
                      )}

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(addr)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-fko-off-white border border-fko-border-grey text-fko-charcoal rounded-xs hover:border-fko-charcoal transition-colors cursor-pointer"
                        >
                          <Edit2 className="w-3 h-3" />
                          <span>{tCommon("edit")}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingAddress(addr)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-red-200 text-red-700 rounded-xs hover:bg-red-50 transition-colors cursor-pointer"
                          aria-label={t("deleteAddress")}
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>{tCommon("delete")}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Add / Edit Address Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
          aria-labelledby="address-modal-title"
        >
          <div className="bg-white border border-fko-border-grey rounded-xs max-w-xl w-full p-6 space-y-5 shadow-xl my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-fko-border-grey pb-3">
              <h2 id="address-modal-title" className="font-heading font-bold text-base text-fko-charcoal">
                {editingAddress ? t("editAddress") : t("addAddress")}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-fko-dark-grey hover:text-fko-charcoal cursor-pointer"
                aria-label={tCommon("close")}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveAddress} className="space-y-4 text-xs" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-fko-charcoal block">
                    {t("addressLabelField")}
                  </label>
                  <input
                    type="text"
                    value={formData.label}
                    onChange={(e) => handleFieldChange("label", e.target.value)}
                    placeholder={t("addressLabelPlaceholder")}
                    className="w-full p-2.5 bg-fko-off-white border border-fko-border-grey rounded-xs text-xs focus:outline-none focus:ring-1 focus:ring-fko-charcoal"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-fko-charcoal block">
                    {tCheckout("recipientName")} *
                  </label>
                  <input
                    type="text"
                    value={formData.recipientName}
                    onChange={(e) => handleFieldChange("recipientName", e.target.value)}
                    placeholder={tCheckout("recipientNamePlaceholder")}
                    className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                      errors.recipientName
                        ? "border-red-500 focus:ring-red-500"
                        : "border-fko-border-grey focus:ring-fko-charcoal"
                    }`}
                  />
                  {errors.recipientName && (
                    <p className="text-[11px] text-red-600">{errors.recipientName}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-fko-charcoal flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-fko-dark-grey" />
                    <span>{tCheckout("country")} *</span>
                  </label>
                  <select
                    value={formData.country}
                    onChange={(e) => handleFieldChange("country", e.target.value)}
                    className="w-full p-2.5 bg-fko-off-white border border-fko-border-grey rounded-xs text-xs focus:outline-none focus:ring-1 focus:ring-fko-charcoal"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {isId ? c.name.id : c.name.en} ({c.code}) — {c.dialCode}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-fko-charcoal block">
                    {tCheckout("phone")} *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleFieldChange("phone", e.target.value)}
                    placeholder={tCheckout("phonePlaceholder")}
                    className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                      errors.phone
                        ? "border-red-500 focus:ring-red-500"
                        : "border-fko-border-grey focus:ring-fko-charcoal"
                    }`}
                  />
                  {errors.phone && <p className="text-[11px] text-red-600">{errors.phone}</p>}
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-fko-charcoal block">
                  {tCheckout("street")} *
                </label>
                <textarea
                  rows={2}
                  value={formData.street}
                  onChange={(e) => handleFieldChange("street", e.target.value)}
                  placeholder={tCheckout("streetPlaceholder")}
                  className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                    errors.street
                      ? "border-red-500 focus:ring-red-500"
                      : "border-fko-border-grey focus:ring-fko-charcoal"
                  }`}
                />
                {errors.street && <p className="text-[11px] text-red-600">{errors.street}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-fko-charcoal block">
                    {tCheckout("district")}
                  </label>
                  <input
                    type="text"
                    value={formData.district}
                    onChange={(e) => handleFieldChange("district", e.target.value)}
                    placeholder={tCheckout("districtPlaceholder")}
                    className="w-full p-2.5 bg-fko-off-white border border-fko-border-grey rounded-xs text-xs focus:outline-none focus:ring-1 focus:ring-fko-charcoal"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-fko-charcoal block">
                    {tCheckout("city")} *
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleFieldChange("city", e.target.value)}
                    placeholder={tCheckout("cityPlaceholder")}
                    className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                      errors.city
                        ? "border-red-500 focus:ring-red-500"
                        : "border-fko-border-grey focus:ring-fko-charcoal"
                    }`}
                  />
                  {errors.city && <p className="text-[11px] text-red-600">{errors.city}</p>}
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-fko-charcoal block">
                    {tCheckout("province")} *
                  </label>
                  <input
                    type="text"
                    value={formData.province}
                    onChange={(e) => handleFieldChange("province", e.target.value)}
                    placeholder={tCheckout("provincePlaceholder")}
                    className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                      errors.province
                        ? "border-red-500 focus:ring-red-500"
                        : "border-fko-border-grey focus:ring-fko-charcoal"
                    }`}
                  />
                  {errors.province && <p className="text-[11px] text-red-600">{errors.province}</p>}
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-fko-charcoal block">
                    {tCheckout("postalCode")} *
                  </label>
                  <input
                    type="text"
                    maxLength={10}
                    value={formData.postalCode}
                    onChange={(e) => handleFieldChange("postalCode", e.target.value)}
                    placeholder={
                      COUNTRIES.find((c) => c.code === formData.country)?.postalPlaceholder ||
                      tCheckout("postalCodePlaceholder")
                    }
                    className={`w-full p-2.5 bg-fko-off-white border rounded-xs text-xs focus:outline-none focus:ring-1 ${
                      errors.postalCode
                        ? "border-red-500 focus:ring-red-500"
                        : "border-fko-border-grey focus:ring-fko-charcoal"
                    }`}
                  />
                  {errors.postalCode && (
                    <p className="text-[11px] text-red-600">{errors.postalCode}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-fko-charcoal block">
                  {t("addressNotesField")}
                </label>
                <input
                  type="text"
                  value={formData.notes}
                  onChange={(e) => handleFieldChange("notes", e.target.value)}
                  placeholder={t("addressNotesPlaceholder")}
                  className="w-full p-2.5 bg-fko-off-white border border-fko-border-grey rounded-xs text-xs focus:outline-none focus:ring-1 focus:ring-fko-charcoal"
                />
              </div>

              <div className="pt-3 border-t border-fko-border-grey flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-white border border-fko-border-grey text-fko-dark-grey text-xs font-medium rounded-xs hover:bg-fko-off-white cursor-pointer"
                >
                  {tCommon("cancel")}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-fko-charcoal text-white text-xs font-semibold rounded-xs hover:bg-black cursor-pointer"
                >
                  {tCommon("save")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Address Confirmation Modal */}
      {deletingAddress && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-fko-border-grey rounded-xs max-w-sm w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-2.5 text-red-700">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h3 className="font-heading font-bold text-sm text-fko-charcoal">
                {t("deleteAddress")}
              </h3>
            </div>
            <p className="text-xs text-fko-dark-grey leading-relaxed">
              {t("confirmDeleteAddress", {
                label: deletingAddress.label || deletingAddress.street,
              })}
            </p>
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-fko-border-grey">
              <button
                type="button"
                onClick={() => setDeletingAddress(null)}
                className="px-3.5 py-2 bg-white border border-fko-border-grey text-xs font-medium text-fko-dark-grey rounded-xs hover:bg-fko-off-white cursor-pointer"
              >
                {tCommon("cancel")}
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-3.5 py-2 bg-red-600 text-white text-xs font-semibold rounded-xs hover:bg-red-700 cursor-pointer"
              >
                {tCommon("delete")}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

