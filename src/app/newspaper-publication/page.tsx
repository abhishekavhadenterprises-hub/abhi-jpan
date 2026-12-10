"use client";

import React from "react";
import { GenericInvestorHero } from "@/components/investors/shared/GenericInvestorComponents";
import { NoDocumentsCard } from "@/components/investors/shared/NoDocumentsCard";

export default function NewspaperPublicationPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <GenericInvestorHero
        title="Newspaper Publication"
        subtitle="Statutory print media publications and financial notices in leading national dailies."
        variant="editorial"
        image="/images/industry-industrial.png"
      />
      <NoDocumentsCard />
    </main>
  );
}
