"use client";

import React from "react";
import { GenericInvestorHero } from "@/components/investors/shared/GenericInvestorComponents";
import { NoDocumentsCard } from "@/components/investors/shared/NoDocumentsCard";

export default function StatementOfDeviationsPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <GenericInvestorHero
        title="Statement of Deviations or Variations"
        subtitle="Quarterly statements on the utilization of public issue proceeds and compliance."
        variant="editorial"
        image="/images/industrial_category_bg.png"
      />
      <NoDocumentsCard />
    </main>
  );
}
