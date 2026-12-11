"use client";

import React from "react";
import { AnnualReportsHero } from "@/components/investors/annual-reports/AnnualReportsHero";
import { AnnualReportsGrid } from "@/components/investors/annual-reports/AnnualReportsGrid";
import { GenericInvestorFilter } from "@/components/investors/shared/GenericInvestorComponents";

export default function AnnualReportsPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-background">
      <AnnualReportsHero />
      <GenericInvestorFilter />
      <AnnualReportsGrid />
    </main>
  );
}
