"use client";

import React from "react";
import { BlogHero } from "@/components/media/blog/BlogHero";
import { NoDocumentsCard } from "@/components/investors/shared/NoDocumentsCard";

export default function BlogPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <BlogHero />
      <NoDocumentsCard />
    </main>
  );
}
