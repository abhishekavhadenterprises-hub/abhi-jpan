"use client";

import React from "react";
import { GenericInvestorHero } from "@/components/investors/shared/GenericInvestorComponents";
import { NoDocumentsCard } from "@/components/investors/shared/NoDocumentsCard";

export default function ShareholdingPatternPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <GenericInvestorHero
        title="Shareholding Pattern"
        subtitle="Quarterly capital ownership disclosures and promoter holding distributions."
        variant="left"
        image="/images/hero-bg.png"
      />
      <NoDocumentsCard />
    </main>
  );
}
