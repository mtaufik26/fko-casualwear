"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Review } from "@/types";
import { seedReviews } from "@/data/reviews";
import { getStorageItem, setStorageItem, STORAGE_KEYS } from "@/lib/storage";
import { useEscapeKey } from "@/lib/use-escape-key";
import { Star, MessageSquarePlus, Check, X, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";

interface ReviewSectionProps {
  productId: string;
  productName: string;
  currentLocale: string;
}

export function ReviewSection({
  productId,
  productName,
  currentLocale,
}: ReviewSectionProps) {
  const t = useTranslations("product");
  const isId = currentLocale === "id";

  const [mounted, setMounted] = useState(false);
  const [localReviews, setLocalReviews] = useState<Review[]>([]);
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);

  useEscapeKey(isWriteModalOpen, () => setIsWriteModalOpen(false));

  // Form states
  const [authorName, setAuthorName] = useState("");
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [comment, setComment] = useState("");

  // Load reviews on mount
  useEffect(() => {
    setMounted(true);
    const stored = getStorageItem<Review[]>(STORAGE_KEYS.REVIEWS, []);
    setLocalReviews(stored);
  }, []);

  // Combine seed reviews for this product + user local reviews
  const allReviews = useMemo(() => {
    const seeds = seedReviews.filter((r) => r.productId === productId);
    const userReviews = localReviews.filter((r) => r.productId === productId);
    return [...userReviews, ...seeds];
  }, [productId, localReviews]);

  // Rating Stats
  const { avgRating, ratingCounts } = useMemo(() => {
    if (allReviews.length === 0) {
      return { avgRating: 5.0, ratingCounts: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } };
    }
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let sum = 0;
    allReviews.forEach((r) => {
      sum += r.rating;
      if (counts[r.rating] !== undefined) counts[r.rating]++;
    });
    const avg = Number((sum / allReviews.length).toFixed(1));
    return { avgRating: avg, ratingCounts: counts };
  }, [allReviews]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) {
      toast.error(isId ? "Lengkapi nama dan komentar ulasan." : "Please fill in all fields.");
      return;
    }

    const newReview: Review = {
      id: `user-rev-${Date.now()}`,
      productId,
      rating,
      authorName: authorName.trim(),
      body: comment.trim(),
      createdAt: new Date().toISOString(),
      isDemo: true,
      source: "user",
    };

    const currentAllStored = getStorageItem<Review[]>(STORAGE_KEYS.REVIEWS, []);
    const updated = [newReview, ...currentAllStored];
    setStorageItem(STORAGE_KEYS.REVIEWS, updated);
    setLocalReviews(updated);

    toast.success(t("reviewSuccess"));
    setIsWriteModalOpen(false);
    setAuthorName("");
    setComment("");
    setRating(5);
  };

  return (
    <section className="py-12 border-t border-fko-border-grey" id="reviews-section">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-10">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-fko-dark-grey">
            {t("demoReviewBadge")}
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-fko-charcoal mt-1">
            {t("reviews")}
          </h2>
          <p className="text-xs text-fko-dark-grey mt-1">
            {t("basedOnReviews", { count: allReviews.length })}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsWriteModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-fko-dark-grey transition-colors"
        >
          <MessageSquarePlus className="w-4 h-4" />
          <span>{t("writeReview")}</span>
        </button>
      </div>

      {/* Ratings Overview Card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 bg-fko-off-white border border-fko-border-grey rounded-xs mb-10">
        {/* Left: Big Score */}
        <div className="md:col-span-4 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-fko-border-grey pb-6 md:pb-0">
          <span className="font-heading font-bold text-5xl text-fko-charcoal">
            {avgRating}
          </span>
          <div className="flex items-center gap-1 my-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= Math.round(avgRating)
                    ? "fill-amber-400 text-amber-400"
                    : "text-fko-border-grey fill-fko-border-grey"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-fko-dark-grey">
            {t("averageRating")}
          </span>
        </div>

        {/* Right: Star Distribution Bars */}
        <div className="md:col-span-8 flex flex-col justify-center gap-2">
          {[5, 4, 3, 2, 1].map((stars) => {
            const count = ratingCounts[stars as keyof typeof ratingCounts] || 0;
            const percentage = allReviews.length > 0 ? (count / allReviews.length) * 100 : 0;
            return (
              <div key={stars} className="flex items-center gap-3 text-xs">
                <span className="w-16 text-fko-dark-grey shrink-0 whitespace-nowrap">{stars} Bintang</span>
                <div className="flex-1 h-2 bg-fko-border-grey/60 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-fko-charcoal rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="w-8 text-right text-fko-dark-grey shrink-0">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Review List */}
      <div className="space-y-4">
        {allReviews.map((rev) => {
          const bodyText = typeof rev.body === "string" ? rev.body : isId ? rev.body.id : rev.body.en;
          const formattedDate = new Date(rev.createdAt).toLocaleDateString(
            isId ? "id-ID" : "en-US",
            { day: "numeric", month: "short", year: "numeric" }
          );

          return (
            <div
              key={rev.id}
              className="p-5 bg-white border border-fko-border-grey rounded-xs space-y-2.5 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-fko-off-white border border-fko-border-grey flex items-center justify-center text-xs font-semibold text-fko-charcoal">
                    {rev.authorName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-fko-charcoal block">
                      {rev.authorName}
                    </span>
                    <span className="text-[10px] text-fko-dark-grey">{formattedDate}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= rev.rating ? "fill-amber-400 text-amber-400" : "text-fko-border-grey"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[9px] uppercase font-semibold px-1.5 py-0.5 rounded-xs bg-fko-off-white text-fko-dark-grey border border-fko-border-grey">
                    {t("demoReviewBadge")}
                  </span>
                </div>
              </div>

              <p className="text-xs text-fko-dark-grey leading-relaxed">{bodyText}</p>
            </div>
          );
        })}
      </div>

      {/* Write Review Modal */}
      {isWriteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setIsWriteModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white border border-fko-border-grey rounded-xs p-6 sm:p-8 shadow-2xl space-y-5"
          >
            <div className="flex items-start justify-between border-b border-fko-border-grey pb-3">
              <div>
                <h3 className="font-heading text-lg font-bold text-fko-charcoal">
                  {t("writeReview")}
                </h3>
                <p className="text-xs text-fko-dark-grey mt-0.5">{productName}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsWriteModalOpen(false)}
                className="p-1 text-fko-dark-grey hover:text-fko-charcoal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              {/* Rating Star Picker */}
              <div>
                <label className="text-xs font-semibold text-fko-charcoal block mb-1.5">
                  {t("reviewRating")}
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star as 1 | 2 | 3 | 4 | 5)}
                      className="p-1 hover:scale-110 transition-transform"
                      aria-label={`${star} Bintang`}
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-fko-border-grey"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs text-fko-dark-grey ml-2 font-medium">
                    {rating} / 5
                  </span>
                </div>
              </div>

              {/* Author Name */}
              <div>
                <label className="text-xs font-semibold text-fko-charcoal block mb-1">
                  {t("reviewAuthor")}
                </label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder={t("reviewAuthorPlaceholder")}
                  className="w-full px-3 py-2 text-xs border border-fko-border-grey rounded-xs focus:outline-none focus:ring-1 focus:ring-fko-charcoal"
                  required
                />
              </div>

              {/* Comment Body */}
              <div>
                <label className="text-xs font-semibold text-fko-charcoal block mb-1">
                  {t("reviewContent")}
                </label>
                <textarea
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t("reviewPlaceholder")}
                  className="w-full px-3 py-2 text-xs border border-fko-border-grey rounded-xs focus:outline-none focus:ring-1 focus:ring-fko-charcoal resize-none"
                  required
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsWriteModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-fko-dark-grey hover:bg-fko-off-white rounded-xs"
                >
                  {t("cancel")}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-fko-charcoal text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-fko-dark-grey transition-colors"
                >
                  {t("submitReview")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

