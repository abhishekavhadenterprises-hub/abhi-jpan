"use client";

import React from "react";
import { SEBIDisclosureHero } from "@/components/investors/sebi-disclosures/SEBIDisclosureHero";
import { SEBIDisclosureIntro } from "@/components/investors/sebi-disclosures/SEBIDisclosureIntro";
import { SEBIDisclosureListing } from "@/components/investors/sebi-disclosures/SEBIDisclosureListing";
import { GenericInvestorFilter } from "@/components/investors/shared/GenericInvestorComponents";
import { SEBIDisclosureComplianceStatement } from "@/components/investors/sebi-disclosures/SEBIDisclosureComplianceStatement";
import { SEBIDisclosureCTA } from "@/components/investors/sebi-disclosures/SEBIDisclosureCTA";

export default function SEBIDisclosuresPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <SEBIDisclosureHero />
      <SEBIDisclosureIntro />
      <GenericInvestorFilter />
      <SEBIDisclosureListing />
      <SEBIDisclosureComplianceStatement />
      <SEBIDisclosureCTA />
    </main>
  );
}
