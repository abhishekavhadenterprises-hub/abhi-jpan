import React from "react";
import { Metadata } from "next";
import { RatingHero } from "@/components/investors/credit-rating/RatingHero";
import { NoDocumentsCard } from "@/components/investors/shared/NoDocumentsCard";

export const metadata: Metadata = {
  title: "Credit Rating | Financial Strength | J Pan Tubular Components Limited",
  description: "Explore J Pan Tubular Components Limited's creditworthiness and financial stability. Access independent credit rating evaluations and historical performance data.",
};

export default function CreditRatingPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <RatingHero />
      <NoDocumentsCard />
    </main>
  );
}
