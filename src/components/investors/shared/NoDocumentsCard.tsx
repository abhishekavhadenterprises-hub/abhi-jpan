"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";

interface NoDocumentsCardProps {
  message?: string;
}

export function NoDocumentsCard({
  message = "No documents available at present.",
}: NoDocumentsCardProps) {
  return (
    <section className="py-12 sm:py-16 md:py-24 bg-white dark:bg-[#050505] transition-colors">
      <div className="container-custom px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto rounded-2xl sm:rounded-3xl border border-[#7BA4D0]/35 dark:border-[#2E5E99]/30 bg-gradient-to-br from-[#F4F8FD] via-[#EBF3FC] to-[#E1ECF8] dark:from-[#0D2440]/50 dark:via-[#071529]/70 dark:to-[#050505] px-8 py-20 sm:px-14 sm:py-28 md:py-32 text-center shadow-sm"
        >
          <div className="mx-auto mb-6 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#0D2440] dark:bg-[#2E5E99] flex items-center justify-center text-white shadow-md shadow-[#0D2440]/15">
            <FileText className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={1.75} />
          </div>

          <p className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#0D2440] dark:text-white">
            {message}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
