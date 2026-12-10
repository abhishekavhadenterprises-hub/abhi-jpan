"use client";

import React from "react";
import { GenericInvestorHero } from "@/components/investors/shared/GenericInvestorComponents";
import { NoDocumentsCard } from "@/components/investors/shared/NoDocumentsCard";

export default function UnclaimedUnpaidPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <GenericInvestorHero
        title="Unclaimed & Unpaid Amounts"
        variant="ledger"
        image="/images/industry-appliances.png"
      />
      <NoDocumentsCard />
    </main>
  );
}
