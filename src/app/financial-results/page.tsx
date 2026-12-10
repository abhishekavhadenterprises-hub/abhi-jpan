"use client";

import React from "react";
import { GenericInvestorHero } from "@/components/investors/shared/GenericInvestorComponents";
import { NoDocumentsCard } from "@/components/investors/shared/NoDocumentsCard";

export default function FinancialResultsPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <GenericInvestorHero
        title="Financial Results"
        subtitle="Comprehensive quarterly and annual audited financial statements and performance metrics."
        variant="bottom"
        image="/images/industrial_category_bg.png"
      />
      <NoDocumentsCard />
    </main>
  );
}
