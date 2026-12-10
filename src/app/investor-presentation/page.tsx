"use client";

import React from "react";
import { GenericInvestorHero } from "@/components/investors/shared/GenericInvestorComponents";
import { NoDocumentsCard } from "@/components/investors/shared/NoDocumentsCard";

export default function InvestorPresentationPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <GenericInvestorHero
        title="Investor Presentation"
        subtitle="Strategic roadmaps, market growth drivers, and corporate capacity disclosures."
        variant="bottom"
        image="/images/hvac_industry_bg.png"
      />
      <NoDocumentsCard />
    </main>
  );
}
