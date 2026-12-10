import React from "react";
import { Metadata } from "next";
import { MaterialHero } from "@/components/investors/material-documents-contracts/MaterialHero";
import { MaterialListing } from "@/components/investors/material-documents-contracts/MaterialListing";
import { AnnualReportsFilter } from "@/components/investors/annual-reports/AnnualReportsFilter";

export const metadata: Metadata = {
  title: "Material Documents & Contracts | Statutory Disclosures | J Pan Tubular Components Limited",
  description: "Access J Pan Tubular Components Limited's authoritative repository of material documents, corporate agreements, and board-approved contracts. Maintained per SEBI LODR mandates.",
};

export default function MaterialDocumentsPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <MaterialHero />
      <AnnualReportsFilter />
      <MaterialListing />
    </main>
  );
}
