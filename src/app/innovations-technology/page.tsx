"use client";

import React from "react";
import { PremiumHero } from "@/components/ui/PremiumHero";
import { NoDocumentsCard } from "@/components/investors/shared/NoDocumentsCard";

export default function InnovationsTechnologyPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <PremiumHero
        title="Innovations &"
        subtitle="Technology."
        description="Advancing precision tubular engineering through automated manufacturing, smart shop-floor telemetry, and continuous process innovation."
        imageSrc="/images/quality/quality-hero-real.jpg"
        laptopOptimized
      />
      <NoDocumentsCard />
    </main>
  );
}
