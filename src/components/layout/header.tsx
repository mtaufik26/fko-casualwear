"use client";

import React, { useState, useEffect, useRef } from "react";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  Globe,
  ArrowRight,
} from "lucide-react";
import { useCart, useWishlist, useAuth } from "@/contexts";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { formatCurrency } from "@/lib/utils";
import { useEscapeKey } from "@/lib/use-escape-key";
import { SlideOverCart } from "@/components/cart";
import { BrandLogo } from "@/components/shared/brand-logo";

export function Header({ currentLocale }: { currentLocale: string }) {
  const tNav = useTranslations("nav");
  const tSearch = useTranslations("search");
  const pathname = usePathname();
  const router = useRouter();

  const { itemCount: cartCount, openDrawer } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { isAuthenticated, customer } = useAuth();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Prevent hydration mismatch for client-only storage counters
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const displayWishlistCount = mounted ? wishlistItems.length : 0;
  const displayCartCount = mounted ? cartCount : 0;
  const displayIsAuthenticated = mounted ? isAuthenticated : false;

  const [isBagBumped, setIsBagBumped] = useState(false);
  const prevCartCountRef = useRef(displayCartCount);

  useEffect(() => {
    if (mounted && displayCartCount > prevCartCountRef.current) {
      setIsBagBumped(true);
      const timer = setTimeout(() => setIsBagBumped(false), 500);
      return () => clearTimeout(timer);
    }
    prevCartCountRef.current = displayCartCount;
  }, [displayCartCount, mounted]);

  // Close search/mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setSearchQuery("");
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEscapeKey(isMobileMenuOpen, () => setIsMobileMenuOpen(false));
  useEscapeKey(isSearchOpen, () => setIsSearchOpen(false));

  // Focus search input when opened
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  // Search suggestions (D-35: max 5 items matching query)
  const searchSuggestions = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || q.length < 2) return [];

    return products
      .filter((p) => {
        const matchName = p.name.toLowerCase().includes(q);
        const matchCat = p.categoryId.toLowerCase().includes(q);
        const matchMat =
          p.materials.id.toLowerCase().includes(q) || p.materials.en.toLowerCase().includes(q);
        const matchColor = p.colors.some(
          (c) =>
            c.label.id.toLowerCase().includes(q) || c.label.en.toLowerCase().includes(q)
        );
        return matchName || matchCat || matchMat || matchColor;
      })
      .slice(0, 5);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  const switchLocale = (newLocale: "id" | "en") => {
    router.replace(pathname, { locale: newLocale });
  };

  const isId = currentLocale === "id";

  return (
    <>
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-fko-border-grey transition-all">
      {/* Main Header Bar */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4">
        {/* Left: Mobile Hamburger & Desktop Navigation */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 -ml-2 text-fko-charcoal lg:hidden hover:text-fko-dark-grey focus:outline-none focus:ring-1 focus:ring-fko-charcoal rounded-sm"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-xs uppercase tracking-widest font-medium text-fko-charcoal whitespace-nowrap"
          >
            <Link
              href="/shop"
              className={`hover:text-fko-dark-grey transition-colors ${
                pathname.startsWith("/shop") || pathname.startsWith("/products")
                  ? "font-semibold underline underline-offset-8"
                  : ""
              }`}
            >
              {tNav("shop")}
            </Link>
            <Link
              href="/collections"
              className={`hover:text-fko-dark-grey transition-colors ${
                pathname.startsWith("/collections") ? "font-semibold underline underline-offset-8" : ""
              }`}
            >
              {tNav("collections")}
            </Link>
            <Link
              href="/lookbook"
              className={`hover:text-fko-dark-grey transition-colors ${
                pathname.startsWith("/lookbook") ? "font-semibold underline underline-offset-8" : ""
              }`}
            >
              {tNav("lookbook")}
            </Link>
            <Link
              href="/about"
              className={`hover:text-fko-dark-grey transition-colors ${
                pathname.startsWith("/about") ? "font-semibold underline underline-offset-8" : ""
              }`}
            >
              {tNav("about")}
            </Link>
            <Link
              href="/contact"
              className={`hover:text-fko-dark-grey transition-colors ${
                pathname.startsWith("/contact") ? "font-semibold underline underline-offset-8" : ""
              }`}
            >
              {tNav("contact")}
            </Link>
          </nav>
        </div>

        {/* Center: Official Brand Logo WebP (wordmark mobile / horizontal desktop) */}
        <div className="flex-1 lg:flex-initial flex justify-center">
          <Link href="/" className="inline-flex items-center justify-center group">
            <BrandLogo
              variant="wordmark-black"
              priority
              className="h-6 sm:hidden w-auto transition-opacity group-hover:opacity-80"
            />
            <BrandLogo
              variant="horizontal-black"
              priority
              className="hidden sm:block h-6 md:h-7 w-auto transition-opacity group-hover:opacity-80"
            />
          </Link>
        </div>

        {/* Right: Actions (Search, Wishlist, Bag, Account, Language) */}
        <div className="flex items-center justify-end gap-3 sm:gap-5 text-fko-charcoal">
          {/* Search Trigger */}
          <button
            type="button"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-1.5 hover:text-fko-dark-grey transition-colors rounded-sm focus:outline-none focus:ring-1 focus:ring-fko-charcoal"
            aria-label={tNav("search")}
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Wishlist Link */}
          <Link
            href="/wishlist"
            className="p-1.5 hover:text-fko-dark-grey transition-colors relative rounded-sm focus:outline-none focus:ring-1 focus:ring-fko-charcoal"
            aria-label={tNav("wishlist")}
          >
            <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
            {displayWishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-fko-charcoal text-white text-[10px] font-semibold flex items-center justify-center">
                {displayWishlistCount}
              </span>
            )}
          </Link>

          {/* Shopping Bag Trigger (Opens Slide-Over Drawer Cart) */}
          <button
            type="button"
            onClick={openDrawer}
            className="p-1.5 hover:text-fko-dark-grey transition-colors relative rounded-sm focus:outline-none focus:ring-1 focus:ring-fko-charcoal"
            aria-label={tNav("bag")}
            title={tNav("bag")}
          >
            <ShoppingBag
              className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ${
                isBagBumped ? "scale-110 text-black" : ""
              }`}
            />
            {displayCartCount > 0 && (
              <span
                className={`absolute -top-1 -right-1 w-4 h-4 rounded-full bg-fko-charcoal text-white text-[10px] font-semibold flex items-center justify-center transition-transform duration-300 ${
                  isBagBumped ? "scale-125 bg-black" : "scale-100"
                }`}
              >
                {displayCartCount}
              </span>
            )}
          </button>

          {/* Account */}
          <Link
            href={displayIsAuthenticated ? "/account" : "/sign-in"}
            className="p-1.5 hover:text-fko-dark-grey transition-colors rounded-sm focus:outline-none focus:ring-1 focus:ring-fko-charcoal"
            aria-label={displayIsAuthenticated ? tNav("account") : tNav("signIn")}
            title={displayIsAuthenticated && customer ? customer.displayName : tNav("signIn")}
          >
            <User className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>

          {/* Language Switcher Dropdown / Toggle */}
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold border-l border-fko-border-grey pl-4 ml-1">
            <button
              type="button"
              onClick={() => switchLocale("id")}
              className={`px-1.5 py-0.5 rounded-sm transition-colors ${
                currentLocale === "id"
                  ? "bg-fko-charcoal text-white"
                  : "text-fko-dark-grey hover:text-fko-charcoal"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => switchLocale("en")}
              className={`px-1.5 py-0.5 rounded-sm transition-colors ${
                currentLocale === "en"
                  ? "bg-fko-charcoal text-white"
                  : "text-fko-dark-grey hover:text-fko-charcoal"
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar Collapsible (D-35: Header Combobox with auto-suggestions) */}
      {isSearchOpen && (
        <div className="border-t border-fko-border-grey bg-white py-4 px-4 sm:px-8 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="max-w-3xl mx-auto relative">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <Search className="absolute left-3 w-4 h-4 text-fko-dark-grey" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tSearch("placeholder")}
                className="w-full pl-10 pr-10 py-2.5 bg-fko-off-white border border-fko-border-grey rounded-sm text-sm text-fko-charcoal placeholder:text-fko-dark-grey focus:outline-none focus:ring-1 focus:ring-fko-charcoal"
                role="combobox"
                aria-expanded={searchSuggestions.length > 0}
                aria-controls="search-suggestions-dropdown"
                aria-autocomplete="list"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="absolute right-3 p-1 text-fko-dark-grey hover:text-fko-charcoal"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </form>

            {/* Suggestions Dropdown (Max 5 items, D-35) */}
            {searchSuggestions.length > 0 && (
              <div
                id="search-suggestions-dropdown"
                role="listbox"
                className="absolute left-0 right-0 top-full mt-2 bg-white border border-fko-border-grey rounded-sm shadow-lg z-50 overflow-hidden divide-y divide-fko-border-grey"
              >
                <div className="p-2 bg-fko-off-white text-[10px] uppercase font-semibold text-fko-dark-grey tracking-wider">
                  {tSearch("suggestions")}
                </div>
                {searchSuggestions.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="flex items-center justify-between p-3 hover:bg-fko-off-white transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-12 bg-fko-off-white border border-fko-border-grey rounded-xs flex items-center justify-center text-[9px] font-bold text-fko-dark-grey">
                        {product.id}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-fko-charcoal group-hover:underline">
                          {product.name}
                        </p>
                        <p className="text-[11px] text-fko-dark-grey">
                          {categories.find((c) => c.id === product.categoryId)?.name[
                            currentLocale === "id" ? "id" : "en"
                          ] ?? product.categoryId}{" "}
                          •{" "}
                          {product.colors
                            .map((c) => (isId ? c.label.id : c.label.en))
                            .join(", ")}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-fko-charcoal">
                      {formatCurrency(product.price)}
                    </span>
                  </Link>
                ))}
                <div className="p-2.5 bg-white text-center">
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="text-xs font-semibold text-fko-charcoal hover:underline inline-flex items-center gap-1"
                  >
                    {tSearch("viewAllResults", { query: searchQuery })}{" "}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>

    {/* Integrated Slide-Over Drawer Cart (rendered outside <header> so backdrop-blur does not trap fixed positioning) */}
    <SlideOverCart />

    {/* Mobile Navigation Drawer */}
    {isMobileMenuOpen && (
      <div
        className="fixed inset-0 z-[100] lg:hidden overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation drawer"
      >
        {/* 1. Backdrop */}
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />

        {/* 2. Slide-over panel container */}
        <div className="fixed inset-y-0 left-0 max-w-full flex pr-10 h-full h-[100dvh]">
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-screen max-w-xs sm:max-w-sm bg-white h-full h-[100dvh] flex flex-col shadow-2xl border-r border-fko-border-grey animate-in slide-in-from-left duration-300 relative z-10"
          >
            {/* Drawer Header (Dedicated clean header with Logo & Close button) */}
            <div className="shrink-0 px-6 py-5 border-b border-fko-border-grey flex items-center justify-between bg-white">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center"
              >
                <BrandLogo variant="wordmark-black" priority className="h-6 w-auto" />
              </Link>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 -mr-2 text-fko-charcoal hover:text-fko-dark-grey focus:outline-none focus:ring-1 focus:ring-fko-charcoal rounded-sm"
                aria-label="Tutup navigasi"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="border-b border-fko-border-grey pb-4">
                <span className="text-[10px] uppercase tracking-widest text-fko-dark-grey font-semibold">
                  {tNav("catalogCategory")}
                </span>
                <nav
                  aria-label="Mobile navigation"
                  className="mt-3 flex flex-col gap-3.5 text-sm font-semibold uppercase tracking-wider text-fko-charcoal"
                >
                  <Link
                    href="/shop"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`hover:text-fko-dark-grey transition-colors ${
                      pathname.startsWith("/shop") || pathname.startsWith("/products")
                        ? "underline underline-offset-4"
                        : ""
                    }`}
                  >
                    {tNav("shop")}
                  </Link>
                  <Link
                    href="/collections"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`hover:text-fko-dark-grey transition-colors ${
                      pathname.startsWith("/collections") ? "underline underline-offset-4" : ""
                    }`}
                  >
                    {tNav("collections")}
                  </Link>
                  <Link
                    href="/lookbook"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`hover:text-fko-dark-grey transition-colors ${
                      pathname.startsWith("/lookbook") ? "underline underline-offset-4" : ""
                    }`}
                  >
                    {tNav("lookbook")}
                  </Link>
                  <Link
                    href="/about"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`hover:text-fko-dark-grey transition-colors ${
                      pathname.startsWith("/about") ? "underline underline-offset-4" : ""
                    }`}
                  >
                    {tNav("about")}
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`hover:text-fko-dark-grey transition-colors ${
                      pathname.startsWith("/contact") ? "underline underline-offset-4" : ""
                    }`}
                  >
                    {tNav("contact")}
                  </Link>
                </nav>
              </div>

              <div className="border-b border-fko-border-grey pb-4">
                <span className="text-[10px] uppercase tracking-widest text-fko-dark-grey font-semibold">
                  {tNav("featuredCategories")}
                </span>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-medium text-fko-dark-grey">
                  {categories.map((c) => (
                    <Link
                      key={c.id}
                      href={`/shop/${c.slug}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="py-1 hover:text-fko-charcoal"
                    >
                      {isId ? c.name.id : c.name.en}
                    </Link>
                  ))}
                  <Link
                    href="/shop"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="col-span-2 pt-1 text-fko-charcoal font-semibold hover:underline"
                  >
                    {tNav("allProducts")} →
                  </Link>
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-widest text-fko-dark-grey font-semibold">
                  {tNav("accountAndHelp")}
                </span>
                <div className="mt-3 flex flex-col gap-2.5 text-xs font-medium text-fko-charcoal">
                  <Link
                    href={displayIsAuthenticated ? "/account" : "/sign-in"}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:underline"
                  >
                    {displayIsAuthenticated && customer ? customer.displayName : tNav("signIn")}
                  </Link>
                  <Link
                    href="/orders"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:underline"
                  >
                    {tNav("myOrders")}
                  </Link>
                  <Link
                    href="/wishlist"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:underline"
                  >
                    {tNav("wishlist")}
                  </Link>
                  <Link
                    href="/bag"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:underline"
                  >
                    {tNav("bag")}
                  </Link>
                  {/* TEMP DISABLED DEMO:
                  <Link
                    href="/demo-info"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-fko-dark-grey hover:underline"
                  >
                    {tNav("demoInfo")}
                  </Link>
                  */}
                </div>
              </div>
            </div>

            {/* Mobile Language Switcher */}
            <div className="shrink-0 p-6 border-t border-fko-border-grey flex items-center justify-between bg-white">
              <span className="text-xs text-fko-dark-grey flex items-center gap-1.5 font-medium">
                <Globe className="w-3.5 h-3.5" /> {tNav("language")}
              </span>
              <div className="flex items-center gap-2 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => switchLocale("id")}
                  className={`px-2.5 py-1 rounded-xs transition-colors ${
                    currentLocale === "id"
                      ? "bg-fko-charcoal text-white"
                      : "text-fko-dark-grey hover:text-fko-charcoal"
                  }`}
                >
                  Indonesia
                </button>
                <button
                  type="button"
                  onClick={() => switchLocale("en")}
                  className={`px-2.5 py-1 rounded-xs transition-colors ${
                    currentLocale === "en"
                      ? "bg-fko-charcoal text-white"
                      : "text-fko-dark-grey hover:text-fko-charcoal"
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
