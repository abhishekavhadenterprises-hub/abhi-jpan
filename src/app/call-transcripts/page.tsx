"use client";

import React from "react";
import { GenericInvestorHero } from "@/components/investors/shared/GenericInvestorComponents";
import { NoDocumentsCard } from "@/components/investors/shared/NoDocumentsCard";

export default function CallTranscriptsPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <GenericInvestorHero
        title="Call Transcripts"
        subtitle="Verbatim transcripts of quarterly earnings conference calls with senior management."
        variant="editorial"
        image="/images/products_hero_bg.png"
      />
      <NoDocumentsCard />
    </main>
  );
}
