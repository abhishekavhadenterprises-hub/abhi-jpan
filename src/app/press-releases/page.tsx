"use client";

import React from "react";
import { GenericInvestorHero } from "@/components/investors/shared/GenericInvestorComponents";
import { NoDocumentsCard } from "@/components/investors/shared/NoDocumentsCard";

export default function PressReleasesPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <GenericInvestorHero
        title="Press Releases"
        subtitle="Official corporate announcements, facility expansions, and media updates."
        variant="editorial"
        image="/images/industrial_industry_bg.png"
      />
      <NoDocumentsCard />
    </main>
  );
}
