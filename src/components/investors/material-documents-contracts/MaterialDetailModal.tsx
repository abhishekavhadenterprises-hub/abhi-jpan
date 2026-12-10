"use client";

import React from "react";
import { FileX2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GenericDocumentModal } from "@/components/investors/shared/GenericInvestorComponents";

interface MaterialDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentData: {
    title: string;
    type: string;
    date: string;
    ref: string;
    fiscal: string;
    summary?: string;
    link?: string;
  } | null;
}

export function MaterialDetailModal({ isOpen, onClose, documentData }: MaterialDetailModalProps) {
  if (!documentData) return null;

  if (!documentData.link) {
    return (
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-[#0D2440]/60 dark:bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md rounded-2xl sm:rounded-3xl border border-[#7BA4D0]/35 dark:border-[#2E5E99]/30 bg-gradient-to-br from-[#F4F8FD] via-[#EBF3FC] to-[#E1ECF8] dark:from-[#0D2440] dark:via-[#071529] dark:to-[#050505] p-6 sm:p-8 text-center shadow-2xl"
            >
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 flex items-center justify-center text-[#0D2440] dark:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mx-auto mb-5 w-14 h-14 rounded-2xl bg-[#0D2440] dark:bg-[#2E5E99] flex items-center justify-center text-white shadow-md shadow-[#0D2440]/15">
                <FileX2 className="w-6 h-6" strokeWidth={1.75} />
              </div>

              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#0D2440] dark:text-white mb-2">
                Document Not Available
              </h3>
              <p className="text-xs sm:text-sm text-[#0D2440]/75 dark:text-silver/80 leading-relaxed mb-6">
                {documentData.title}
              </p>

              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-[#0D2440] hover:bg-[#2E5E99] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <GenericDocumentModal
      isOpen={isOpen}
      onClose={onClose}
      item={{
        date: documentData.date,
        period: documentData.fiscal,
        particulars: `${documentData.title} (${documentData.type})`,
        link: documentData.link,
      }}
    />
  );
}
