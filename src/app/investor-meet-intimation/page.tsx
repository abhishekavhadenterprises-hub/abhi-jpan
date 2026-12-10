"use client";

import React from "react";
import { GenericInvestorHero } from "@/components/investors/shared/GenericInvestorComponents";
import { NoDocumentsCard } from "@/components/investors/shared/NoDocumentsCard";

export default function InvestorMeetIntimationPage() {
  return (
    <main className="overflow-hidden">
      <GenericInvestorHero
        title="Investor Meet Intimation"
        subtitle="Schedules and disclosures for institutional investor meetings and analyst conferences."
        variant="editorial"
        image="/images/appliances_industry_bg.png"
      />
      <NoDocumentsCard />
    </main>
  );
}
