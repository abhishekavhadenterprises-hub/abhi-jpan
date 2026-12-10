"use client";

import React from "react";
import { GenericInvestorHero } from "@/components/investors/shared/GenericInvestorComponents";
import { NoDocumentsCard } from "@/components/investors/shared/NoDocumentsCard";

export default function CallAudioRecordingsPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <GenericInvestorHero
        title="Call Audio Recordings"
        variant="editorial"
        image="/images/industry-auto.png"
      />
      <NoDocumentsCard />
    </main>
  );
}
