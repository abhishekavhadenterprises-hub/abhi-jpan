"use client";

import React, { useRef, useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { 
  Download, 
  FileText, 
  Search, 
  Filter, 
  ExternalLink, 
  ShieldCheck, 
  CheckCircle2, 
  X, 
  LayoutGrid, 
  List, 
  ArrowUpDown, 
  Eye, 
  ArrowUpRight, 
  Share2, 
  RotateCcw,
  FileSpreadsheet,
  Video,
  Play,
  ArrowLeft,
  AlertCircle
} from "lucide-react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { PdfDocumentViewer } from "@/components/ui/PdfDocumentViewer";
import { DrhpDisclaimerModal } from "./DrhpDisclaimerModal";
import { useLaptopPacing } from "@/hooks/useLaptopPacing";

/* =========================================================================
   1. CINEMATIC HERO COMPONENT (PREMIUM HERO ANIMATIONS)
   ========================================================================= */

export interface GenericInvestorHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
  parent?: string;
  variant?: "bottom" | "centered" | "left" | "ledger" | "editorial";
  chips?: Array<{ label: string; value: string }>;
  badgeText?: string;
}

export function GenericInvestorHero({
  title,
  subtitle = "Precision Disclosures & Corporate Transparency",
  image = "/images/about-hero-new.png",
  parent = "INVESTOR RELATIONS",
  badgeText,
  chips
}: GenericInvestorHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isLaptop, revealDuration, staggerDelay } = useLaptopPacing();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.5,
  });

  // Parallax Calculations with consistent drag deceleration
  const imageY = useTransform(smoothProgress, [0, 1], ["0%", "25%"]);
  const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(smoothProgress, [0, 1], ["0%", "35%"]);
  const textOpacity = useTransform(smoothProgress, [0, 0.8], [1, 0]);

  // Staggered 3D Character Animation Variants
  const sentence = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  };

  const letter = {
    hidden: { opacity: 0, y: 40, rotateX: -45 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { duration: revealDuration(0.8), ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const displayBadge = badgeText;
  const normalizedTitle = title.replace(/\u00A0/g, " ").trim();
  const words = normalizedTitle.split(/\s+/);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[65vh] sm:min-h-[75vh] md:min-h-[80vh] w-full flex flex-col items-center justify-center overflow-hidden pt-24 sm:pt-32 pb-14 sm:pb-20 bg-[#071321]"
    >
      {/* Dynamic Cinematic Inset Frame */}
      <motion.div
        initial={{ 
          opacity: 0, 
          scale: 0.95, 
          borderRadius: "100px", 
          top: "2rem", 
          bottom: "2rem", 
          left: "2rem", 
          right: "2rem" 
        }}
        whileInView={{ 
          opacity: 1, 
          scale: 1, 
          borderRadius: "0px", 
          top: "0px", 
          bottom: "0px", 
          left: "0px", 
          right: "0px" 
        }}
        viewport={{ once: true }}
        transition={{ 
          opacity: { duration: 1 },
          scale: { duration: 1 },
          default: { duration: 3.5, delay: 1, ease: [0.16, 1, 0.3, 1] } 
        }}
        className="absolute z-0 overflow-hidden shadow-2xl shadow-black/20 dark:shadow-black/50"
      >
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="absolute inset-0 w-full h-full origin-center"
        >
          <Image
            src={image}
            alt={title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-90 dark:brightness-[0.4] saturate-[0.9] contrast-[1.1]"
          />
        </motion.div>

        {/* Gradient Scrims for Flawless Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#071321] via-black/40 via-50% to-black/30 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30 pointer-events-none" />

        {/* Subtle Glowing Perimeter Border */}
        <motion.div 
          initial={{ borderRadius: "100px" }}
          whileInView={{ borderRadius: "0px" }}
          viewport={{ once: true }}
          transition={{ duration: 3.5, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 border border-white/20 dark:border-white/10 pointer-events-none mix-blend-overlay" 
        />
      </motion.div>

      {/* Hero Content Lockup */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="container-custom relative z-10 w-full flex flex-col items-center text-center justify-center px-4"
      >
        {/* Floating Glassmorphic Category Kicker */}
        {displayBadge && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: revealDuration(0.8), delay: isLaptop ? staggerDelay(0.1) : 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 sm:mb-6 md:mb-8 inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white/10 dark:bg-black/30 backdrop-blur-md border border-white/20 shadow-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7BA4D0] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7BA4D0]" />
            </span>
            <span className="text-[9px] sm:text-[10px] md:text-xs font-heading font-black text-white uppercase tracking-[0.25em]">
              {displayBadge}
            </span>
          </motion.div>
        )}

        {/* Staggered 3D Typography Reveal */}
        <motion.div
          variants={sentence}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center space-y-1 sm:space-y-2 max-w-4xl mx-auto w-full"
          style={{ perspective: "1000px" }}
        >
          <motion.h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-heading font-black text-white tracking-tight leading-[1.12] text-balance text-center">
            {words.map((word, wordIndex, wordsArr) => (
              <span key={word + "-" + wordIndex} className="inline-block whitespace-nowrap">
                {word.split("").map((char, charIndex) => (
                  <motion.span key={char + "-" + charIndex} variants={letter} className="inline-block">
                    {char}
                  </motion.span>
                ))}
                {wordIndex < wordsArr.length - 1 && (
                  <span className="inline-block">&nbsp;</span>
                )}
              </span>
            ))}
          </motion.h1>
        </motion.div>

        {/* Subtitle Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: revealDuration(0.9), delay: isLaptop ? 0.2 : 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 sm:mt-6 md:mt-8 text-xs sm:text-base md:text-lg text-white/85 font-normal leading-relaxed max-w-2xl mx-auto px-2"
        >
          {subtitle}
        </motion.p>

        {/* Optional Data Chips */}
        {chips && chips.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: revealDuration(0.8), delay: isLaptop ? 0.3 : 1 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-6"
          >
            {chips.map((chip, cIdx) => (
              <div
                key={cIdx}
                className="px-4 py-2 rounded-xl bg-black/40 backdrop-blur-md border border-white/20 text-white flex items-center gap-2 text-xs"
              >
                <span className="text-[#7BA4D0] font-sans font-medium">{chip.label}:</span>
                <span className="font-heading font-bold text-white">{chip.value}</span>
              </div>
            ))}
          </motion.div>
        )}
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute bottom-8 sm:bottom-12 z-20 flex flex-col items-center gap-3"
      >
        <span className="text-[9px] font-heading font-bold text-white/50 uppercase tracking-[0.35em]">
          Scroll to Explore
        </span>
        <div className="w-[1px] h-10 bg-white/20 overflow-hidden relative">
          <motion.div
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/2 bg-[#7BA4D0] absolute top-0 left-0"
          />
        </div>
      </motion.div>
    </section>
  );
}

/* =========================================================================
   2. PRECISION FILTER & VIEW SWITCHER TOOLBAR
   ========================================================================= */

export function GenericInvestorFilter() {
  return (
    <React.Suspense fallback={<div className="py-6 text-center text-[#0D2440]/50 dark:text-white/50 font-heading font-medium">Loading controls...</div>}>
      <GenericInvestorFilterInner />
    </React.Suspense>
  );
}

function GenericInvestorFilterInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const sort = searchParams.get("sort") || "desc";
  const viewMode = searchParams.get("view") || "ledger";
  const initialQuery = searchParams.get("q") || "";
  const [searchQuery, setSearchQuery] = React.useState(initialQuery);

  React.useEffect(() => {
    if (searchParams.get("view")) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete("view");
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (searchQuery) {
        params.set("q", searchQuery);
      } else {
        params.delete("q");
      }
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, pathname, router, searchParams]);

  const toggleSort = () => {
    const newSort = sort === "desc" ? "asc" : "desc";
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", newSort);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const setView = (mode: "grid" | "ledger") => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("view", mode);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <section className="relative z-30 bg-gradient-to-b from-white to-[#F8FAFC] dark:from-[#071321] dark:to-[#0A1A2E] border-y border-[#7BA4D0]/15 py-3 sm:py-4 transition-colors">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
          
          {/* Status Label */}
          <div className="flex items-center gap-2 text-[10px] sm:text-xs font-heading font-bold text-[#2E5E99] dark:text-[#7BA4D0] uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Audited Statutory Disclosures</span>
          </div>

          {/* Action Cluster: Search + Sort + View */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-2.5">
            {/* Search Input */}
            <div className="relative flex-grow sm:flex-grow-0 sm:w-64 w-full">
              <input
                type="text"
                placeholder="Search archive..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white dark:bg-[#0D2440]/80 border border-[#7BA4D0]/30 dark:border-white/15 rounded-xl py-2 pl-9 pr-8 text-xs text-[#0D2440] dark:text-white placeholder:text-[#0D2440]/45 dark:placeholder:text-white/40 focus:outline-none focus:border-[#2E5E99] transition-all shadow-2xs"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#2E5E99] dark:text-[#7BA4D0] pointer-events-none" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-[#0D2440] dark:text-white/60 dark:hover:text-white transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort Toggle */}
            <button
              onClick={toggleSort}
              title="Toggle Chronological Sorting"
              className="flex items-center gap-2 bg-white dark:bg-[#0D2440] border border-[#7BA4D0]/30 dark:border-white/15 rounded-xl py-2 px-3 text-xs font-heading font-bold text-[#0D2440] dark:text-white hover:border-[#2E5E99] transition-all shrink-0 shadow-2xs"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-[#2E5E99] dark:text-[#7BA4D0]" />
              <span className="hidden sm:inline">{sort === "desc" ? "Newest" : "Oldest"}</span>
            </button>

            {/* View Mode Switcher */}
            <div className="flex items-center p-0.5 bg-[#E7F0FA]/60 dark:bg-black/40 border border-[#7BA4D0]/25 rounded-xl shrink-0">
              <button
                onClick={() => setView("grid")}
                className={cn(
                  "p-1.5 rounded-lg text-xs font-medium transition-all",
                  viewMode === "grid"
                    ? "bg-white dark:bg-[#0D2440] text-[#2E5E99] dark:text-white shadow-2xs font-bold"
                    : "text-[#0D2440]/60 dark:text-white/60 hover:text-[#0D2440]"
                )}
                title="Bento Grid View"
                aria-label="Bento Grid View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setView("ledger")}
                className={cn(
                  "p-1.5 rounded-lg text-xs font-medium transition-all",
                  viewMode === "ledger"
                    ? "bg-white dark:bg-[#0D2440] text-[#2E5E99] dark:text-white shadow-2xs font-bold"
                    : "text-[#0D2440]/60 dark:text-white/60 hover:text-[#0D2440]"
                )}
                title="Ledger Table View"
                aria-label="Ledger Table View"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   3. SHARED DOCUMENT MODAL (FOR INSTANT PREVIEW)
   ========================================================================= */

export interface ModalItem {
  id?: number | string;
  date?: string;
  period?: string;
  particulars?: string;
  title?: string;
  link?: string;
  downloadUrl?: string;
  type?: string;
}

function getYouTubeEmbedUrl(url: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11
    ? `https://www.youtube.com/embed/${match[2]}?autoplay=1&rel=0`
    : null;
}

export function GenericDocumentModal({
  item,
  isOpen,
  onClose
}: {
  item: ModalItem | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;

  if (!item.link && !item.downloadUrl) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          onClick={onClose}
          className="absolute inset-0 bg-[#0D2440]/60 dark:bg-black/75 backdrop-blur-sm"
        />
        <div className="relative z-10 w-full max-w-md rounded-2xl sm:rounded-3xl border border-[#7BA4D0]/35 dark:border-[#2E5E99]/30 bg-gradient-to-br from-[#F4F8FD] via-[#EBF3FC] to-[#E1ECF8] dark:from-[#0D2440] dark:via-[#071529] dark:to-[#050505] p-6 sm:p-8 text-center shadow-2xl">
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 flex items-center justify-center text-[#0D2440] dark:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="mx-auto mb-5 w-14 h-14 rounded-2xl bg-[#0D2440] dark:bg-[#2E5E99] flex items-center justify-center text-white shadow-md shadow-[#0D2440]/15">
            <FileText className="w-6 h-6" strokeWidth={1.75} />
          </div>

          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#0D2440] dark:text-white mb-2">
            Document Not Available
          </h3>
          <p className="text-xs sm:text-sm text-[#0D2440]/75 dark:text-silver/80 leading-relaxed mb-6">
            {item.particulars || item.title || "Statutory Document"}
          </p>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#0D2440] hover:bg-[#2E5E99] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  const displayDate = item.period || item.date || "";
  const displayTitle = item.particulars || item.title || "Statutory Document";
  const downloadLink = item.downloadUrl || item.link || "/sample-report.pdf";
  const youtubeEmbedUrl = getYouTubeEmbedUrl(downloadLink);
  const isYouTube = !!youtubeEmbedUrl;
  const isVideo = isYouTube || downloadLink.toLowerCase().includes(".mp4") || downloadLink.toLowerCase().includes(".webm");

  return (
    <div data-lenis-prevent="true" className="fixed inset-0 z-[100] w-screen h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#071321] animate-in fade-in duration-200 overflow-hidden">
      {/* Top Header Bar — 2-tier on Mobile to Prevent Button Overlap (Image 2/4 bug solved) */}
      <header className="border-b border-[#7BA4D0]/20 bg-white/95 dark:bg-[#0D2440]/95 backdrop-blur-md z-20 shrink-0 px-3 sm:px-6 md:px-8 py-2.5 sm:py-0 sm:h-18 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
        {/* Tier 1: Left Nav & Actions */}
        <div className="flex items-center justify-between gap-2 w-full sm:w-auto min-w-0">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl bg-[#E7F0FA] dark:bg-[#071321] hover:bg-[#2E5E99] hover:text-white dark:hover:bg-[#2E5E99] text-[#0D2440] dark:text-white border border-[#7BA4D0]/30 transition-all font-heading font-bold text-xs uppercase tracking-wider shrink-0 shadow-xs cursor-pointer"
              title="Back to Filings (Esc)"
              aria-label="Back to Filings"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </button>

            {displayDate && (
              <span className="px-2 sm:px-2.5 py-1 rounded-lg bg-[#E7F0FA] dark:bg-[#071321] text-[#2E5E99] dark:text-[#7BA4D0] font-heading font-black text-[11px] sm:text-xs shrink-0 border border-[#7BA4D0]/20 whitespace-nowrap">
                {displayDate}
              </span>
            )}

            {/* Desktop Title Inline */}
            <div className="min-w-0 hidden sm:block">
              <h1 className="text-xs sm:text-sm md:text-base font-heading font-black text-[#0D2440] dark:text-white truncate" title={displayTitle}>
                {displayTitle}
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] font-heading uppercase tracking-wider text-[#2E5E99] dark:text-[#7BA4D0] font-bold">
                  {isVideo ? "Official Audio-Visual Filing" : "Statutory PDF Filing"}
                </span>
                <span className="text-[#7BA4D0]/40 text-xs hidden md:inline">•</span>
                <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-heading font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                  <ShieldCheck className="w-3 h-3 text-emerald-500" />
                  Audited & Verified
                </span>
              </div>
            </div>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href={downloadLink}
              download
              className="w-8 h-8 sm:w-auto sm:px-4 sm:py-2 rounded-xl bg-[#0D2440] dark:bg-[#2E5E99] hover:bg-[#2E5E99] text-white transition-all font-heading font-bold text-xs uppercase tracking-wider shadow-xs shrink-0 flex items-center justify-center gap-1.5"
              title={isVideo ? "Download Video" : "Download PDF"}
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Download</span>
            </a>

            <a
              href={downloadLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 sm:w-auto sm:px-3.5 sm:py-2 rounded-xl bg-white dark:bg-[#0D2440] hover:border-[#2E5E99] text-[#0D2440] dark:text-white border border-[#7BA4D0]/30 transition-all font-heading font-bold text-xs uppercase tracking-wider shadow-xs shrink-0 flex items-center justify-center gap-1.5"
              title="Open in external viewer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#2E5E99] dark:text-[#7BA4D0]" />
              <span className="hidden lg:inline">Open in Tab</span>
            </a>

            <button
              onClick={() => {
                if (typeof window !== "undefined" && navigator.clipboard) {
                  const fullUrl = downloadLink.startsWith("http") 
                    ? downloadLink 
                    : `${window.location.origin}${downloadLink}`;
                  navigator.clipboard.writeText(fullUrl);
                  toast.success("Document link copied to clipboard!");
                }
              }}
              className="w-8 h-8 sm:w-auto p-2 sm:px-3 sm:py-2 rounded-xl bg-white dark:bg-[#0D2440] hover:border-[#2E5E99] text-[#0D2440] dark:text-white border border-[#7BA4D0]/30 transition-all font-heading font-bold text-xs uppercase tracking-wider shadow-xs shrink-0 flex items-center justify-center gap-1.5 cursor-pointer"
              title="Copy document link"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Share</span>
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 p-1.5 rounded-xl text-[#0D2440]/70 dark:text-white/70 hover:text-[#0D2440] dark:hover:text-white hover:bg-[#E7F0FA] dark:hover:bg-white/10 transition-colors shrink-0 flex items-center justify-center cursor-pointer"
              aria-label="Close viewer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tier 2 on Phone: Document Title & Statutory Badge (Zero text collision) */}
        <div className="sm:hidden w-full min-w-0 pt-1 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-2">
          <h1 className="text-xs font-heading font-bold text-[#0D2440] dark:text-white truncate" title={displayTitle}>
            {displayTitle}
          </h1>
          <span className="text-[9px] font-heading uppercase tracking-wider text-[#2E5E99] dark:text-[#7BA4D0] font-bold shrink-0">
            {isVideo ? "Audio-Visual" : "Statutory PDF"}
          </span>
        </div>
      </header>

      {/* Main Fullpage Document Canvas */}
      <div className="flex-1 w-full h-[calc(100vh-64px)] relative bg-[#EBF3FC]/30 dark:bg-black/90 flex flex-col overflow-hidden">
        {isYouTube ? (
          <div className="w-full h-full flex items-center justify-center bg-black p-2 sm:p-6 md:p-8">
            <div className="w-full h-full max-w-6xl max-h-[85vh] aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black">
              <iframe
                src={youtubeEmbedUrl!}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                title={displayTitle}
              />
            </div>
          </div>
        ) : isVideo ? (
          <div className="w-full h-full flex items-center justify-center bg-black p-4 sm:p-8">
            {videoError ? (
              <div className="text-center p-8 max-w-lg bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md shadow-2xl animate-in zoom-in-95 duration-200">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mx-auto mb-4">
                  <AlertCircle className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-heading font-black text-white mb-2">
                  Video Stream Unavailable on Host
                </h3>
                <p className="text-xs text-white/70 leading-relaxed mb-6 font-normal">
                  The video file (<code className="text-amber-300 font-mono text-[11px] bg-black/40 px-1.5 py-0.5 rounded">{downloadLink}</code>) was not found on the web server (HTTP 404). Files over 1 GB are excluded from the Git repository due to GitHub/Vercel size limits.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={downloadLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-[#2E5E99] hover:bg-[#7BA4D0] text-white text-xs font-heading font-bold uppercase tracking-wider transition-all"
                  >
                    Open Direct Link
                  </a>
                  <button
                    onClick={() => setVideoError(false)}
                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-heading font-bold uppercase tracking-wider transition-all"
                  >
                    Retry Playback
                  </button>
                </div>
              </div>
            ) : (
              <video
                controls
                autoPlay
                playsInline
                onError={() => setVideoError(true)}
                className="w-full h-full max-h-full max-w-6xl object-contain rounded-xl shadow-2xl"
                src={downloadLink}
              >
                Your browser does not support video playback.
              </video>
            )}
          </div>
        ) : (
          <PdfDocumentViewer
            url={downloadLink}
            title={displayTitle}
            className="w-full h-full flex-grow"
          />
        )}
        <div className="h-1 w-full bg-gradient-to-r from-[#2E5E99] via-[#7BA4D0] to-[#2E5E99] shrink-0" />
      </div>
    </div>
  );
}

/* =========================================================================
   4. GENERIC INVESTOR TABLE (USED IN ANNUAL RETURN, BOARD MEETINGS, ETC.)
   ========================================================================= */

export interface TableItem {
  id: number | string;
  date: string;
  particulars: string;
  link: string;
}

export interface GenericInvestorTableProps {
  data: TableItem[];
}

export function GenericInvestorTable({ data }: GenericInvestorTableProps) {
  return (
    <React.Suspense fallback={<div className="py-16 text-center text-[#0D2440]/50 dark:text-white/50 font-heading font-medium">Loading archives...</div>}>
      <GenericInvestorTableInner data={data} />
    </React.Suspense>
  );
}

function GenericInvestorTableInner({ data }: GenericInvestorTableProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { isLaptop, revealDuration, staggerDelay, hoverClass } = useLaptopPacing();

  const sort = searchParams.get("sort") || "desc";
  const query = (searchParams.get("q") || "").toLowerCase().trim();
  const viewMode = searchParams.get("view") || "ledger";

  const [activeModalItem, setActiveModalItem] = useState<TableItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingDisclaimerItem, setPendingDisclaimerItem] = useState<TableItem | null>(null);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);

  const isDrhpAudioVisualItem = (item: TableItem | null) => {
    if (!item?.particulars) return false;
    const lower = item.particulars.toLowerCase();
    return lower.includes("drhp audio-visual") || lower.includes("drhp audio visual");
  };

  const handleOpenModal = (item: TableItem) => {
    if (isDrhpAudioVisualItem(item)) {
      setPendingDisclaimerItem(item);
      setIsDisclaimerOpen(true);
      return;
    }
    setActiveModalItem(item);
    setIsModalOpen(true);
  };

  const handleDisclaimerConfirm = () => {
    if (pendingDisclaimerItem) {
      setActiveModalItem(pendingDisclaimerItem);
      setIsModalOpen(true);
    }
    setIsDisclaimerOpen(false);
    setPendingDisclaimerItem(null);
  };

  const handleDisclaimerCancel = () => {
    setIsDisclaimerOpen(false);
    setPendingDisclaimerItem(null);
    toast.error("Access Restricted: Statutory confirmation is required to view DRHP Audio-Visual materials.");
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setActiveModalItem(null);
  };

  const clearFilters = () => {
    router.push(pathname, { scroll: false });
  };

  // Filtered & Sorted data
  const sortedData = useMemo(() => {
    let list = [...data];

    if (query) {
      list = list.filter(
        (item) =>
          item.particulars.toLowerCase().includes(query) ||
          (item.date && item.date.toLowerCase().includes(query))
      );
    }

    return list.sort((a, b) => {
      if (a.date && b.date) {
        if (sort === "asc") {
          return a.date.localeCompare(b.date);
        }
        return b.date.localeCompare(a.date);
      }
      return sort === "desc" ? -1 : 1;
    });
  }, [data, sort, query]);

  const isDefaultView = !query && sort === "desc";
  const flagshipItem = isDefaultView && sortedData.length > 0 ? sortedData[0] : null;
  const gridItems = sortedData;

  return (
    <section className="py-10 sm:py-16 md:py-20 lg:py-24 bg-white dark:bg-[#071321] transition-colors relative">
      <div className="absolute inset-0 bg-[radial-gradient(#7BA4D0_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.12] dark:opacity-[0.08] pointer-events-none" />

      <div className="container-custom relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 sm:pb-8 border-b border-[#7BA4D0]/15 mb-8 sm:mb-10 gap-3 sm:gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] sm:text-[11px] font-heading font-black text-[#2E5E99] dark:text-[#7BA4D0] uppercase tracking-[0.25em]">
                Disclosure Archive
              </span>
              <span className="text-[10px] sm:text-[11px] px-2.5 py-0.5 rounded-full bg-[#E7F0FA] dark:bg-white/10 text-[#0D2440] dark:text-white font-heading font-bold">
                {sortedData.length} {sortedData.length === 1 ? "Record" : "Records"}
              </span>
            </div>
            <p className="text-xs text-[#0D2440]/60 dark:text-white/60 font-medium mt-0.5">
              Official filings & statutory records for stakeholders
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto text-xs font-semibold text-[#0D2440]/70 dark:text-white/70">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span className="font-heading font-bold text-[10px] sm:text-[11px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Audit Verified
            </span>
          </div>
        </div>

        {/* Empty State */}
        {sortedData.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16 sm:py-20 px-6 rounded-2xl sm:rounded-3xl bg-[#F8FAFC] dark:bg-[#0D2440]/40 border border-[#7BA4D0]/20 max-w-xl mx-auto my-8"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#E7F0FA] dark:bg-[#0D2440] border border-[#7BA4D0]/30 flex items-center justify-center mx-auto mb-5 text-[#2E5E99]">
              <FileSpreadsheet className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-heading font-black text-[#0D2440] dark:text-white mb-2">
              No Disclosures Found
            </h3>
            <p className="text-xs text-[#0D2440]/60 dark:text-white/60 mb-6 leading-relaxed">
              No records match your query. Try resetting your search to browse all historical filings.
            </p>
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D2440] hover:bg-[#2E5E99] text-white text-xs font-heading font-bold transition-all shadow-md"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Search
            </button>
          </motion.div>
        )}

        {/* VIEW MODE 1: EDITORIAL BENTO GRID */}
        {viewMode === "grid" && sortedData.length > 0 && (
          <div className="space-y-6 sm:space-y-8">
            
            {/* FLAGSHIP SPOTLIGHT CARD (Light Blue Container with White Tactile Document) */}
            {flagshipItem && (
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#E7F0FA] dark:bg-[#0D2440] text-[#0D2440] dark:text-white border border-[#7BA4D0]/40 dark:border-[#7BA4D0]/30 shadow-xl shadow-[#2E5E99]/8 p-5 sm:p-8 md:p-10 lg:p-12 group transition-all"
              >
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#7BA4D0]/20 dark:bg-[#2E5E99]/25 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#2E5E99]/15 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
                  
                  {/* Left Column Information */}
                  <div className="lg:col-span-7 space-y-4 sm:space-y-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-heading font-bold text-[#0D2440]/65 dark:text-white/65 tracking-wider">
                        Cycle {flagshipItem.date}
                      </span>
                    </div>

                    <div className="space-y-1.5 sm:space-y-2">
                      <h3 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-black tracking-tight text-[#0D2440] dark:text-white leading-tight">
                        {flagshipItem.particulars}
                      </h3>
                      <p className="text-xl sm:text-2xl lg:text-3xl font-heading font-black text-[#2E5E99] dark:text-[#7BA4D0] tracking-tight">
                        {flagshipItem.date}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm md:text-base text-[#0D2440]/80 dark:text-white/80 max-w-xl leading-relaxed">
                      Official statutory archive filed under regulatory corporate governance guidelines for complete transparency and compliance.
                    </p>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-1 sm:pt-2">
                      <div className="px-3 sm:px-3.5 py-1.5 rounded-lg sm:rounded-xl bg-white dark:bg-[#0D2440]/60 border border-[#7BA4D0]/30 dark:border-white/10 text-[11px] sm:text-xs font-heading font-medium text-[#0D2440] dark:text-white/90 shadow-2xs">
                        Format: <span className="text-[#2E5E99] dark:text-[#7BA4D0] font-heading font-bold">Official PDF</span>
                      </div>
                      <div className="px-3 sm:px-3.5 py-1.5 rounded-lg sm:rounded-xl bg-white dark:bg-[#0D2440]/60 border border-[#7BA4D0]/30 dark:border-white/10 text-[11px] sm:text-xs font-heading font-medium text-[#0D2440] dark:text-white/90 shadow-2xs">
                        Status: <span className="text-emerald-700 dark:text-emerald-400 font-heading font-bold">Audited & Published</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 sm:pt-4">
                      <a
                        href={flagshipItem.link}
                        download
                        className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3.5 rounded-xl sm:rounded-2xl bg-[#0D2440] hover:bg-[#2E5E99] text-white text-xs sm:text-sm font-heading font-bold uppercase tracking-wider transition-all flex items-center gap-2.5 shadow-lg group/btn hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <Download className="w-4 h-4 text-white group-hover/btn:translate-y-0.5 transition-transform" />
                        Download Official PDF
                      </a>

                      <button
                        onClick={() => handleOpenModal(flagshipItem)}
                        className="w-full sm:w-auto justify-center px-6 py-3.5 rounded-xl sm:rounded-2xl bg-white hover:bg-[#F4F8FD] dark:bg-[#0D2440] dark:hover:bg-white/10 border border-[#7BA4D0]/40 dark:border-white/20 text-[#0D2440] dark:text-white text-xs sm:text-sm font-heading font-bold transition-all flex items-center gap-2 shadow-sm hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <Eye className="w-4 h-4 text-[#2E5E99] dark:text-[#7BA4D0]" />
                        Document Preview
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Tactile Pure White Document Card */}
                  <div className="lg:col-span-5 flex justify-center lg:justify-end">
                    <div 
                      onClick={() => handleOpenModal(flagshipItem)}
                      className="cursor-pointer relative w-full max-w-sm aspect-[4/5] rounded-2xl sm:rounded-3xl bg-white text-[#0D2440] border border-[#7BA4D0]/35 p-5 sm:p-8 flex flex-col justify-between shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:border-[#2E5E99] group-hover:shadow-2xl"
                    >
                      <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-[#7BA4D0]/20">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-[#E7F0FA] border border-[#7BA4D0]/30 flex items-center justify-center text-[#2E5E99]">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[10px] font-heading font-bold tracking-widest uppercase text-[#0D2440]/60 block">
                              STATUTORY DOCKET
                            </span>
                            <span className="text-xs font-heading font-bold text-[#0D2440] tracking-wide">
                              J PAN TUBULAR
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="my-auto text-center space-y-2 py-4 sm:py-6">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#E7F0FA] border border-[#7BA4D0]/30 flex items-center justify-center mx-auto text-[#2E5E99] shadow-xs">
                          <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8" />
                        </div>
                        <p className="text-xl sm:text-2xl md:text-3xl font-heading font-black text-[#0D2440] tracking-tight pt-1.5 sm:pt-2">
                          {flagshipItem.date}
                        </p>
                        <p className="text-[10px] font-heading font-bold uppercase tracking-widest text-[#0D2440]/55">
                          Official Corporate Filing
                        </p>
                      </div>

                      <div className="pt-3 sm:pt-4 border-t border-[#7BA4D0]/20 flex items-center justify-between text-xs text-[#0D2440]/80">
                        <span className="font-heading font-bold text-[11px] sm:text-xs">Click to Inspect</span>
                        <div className="w-7 h-7 rounded-full bg-[#E7F0FA] flex items-center justify-center group-hover:bg-[#2E5E99] group-hover:text-white transition-colors">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* Archival Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {gridItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: isLaptop ? Math.min(idx % 6, 5) * staggerDelay(0.05) : idx * 0.05, duration: revealDuration(0.5), ease: [0.16, 1, 0.3, 1] }}
                  className={cn("group relative bg-[#F8FAFC] dark:bg-[#0D2440]/30 hover:bg-white dark:hover:bg-[#0D2440]/70 border border-[#7BA4D0]/25 hover:border-[#2E5E99] dark:hover:border-[#7BA4D0] rounded-2xl sm:rounded-3xl p-5 sm:p-7 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-xl shadow-xs", hoverClass("duration-300"))}
                >
                  <div className={cn("absolute top-4 sm:top-5 right-5 sm:right-6 text-4xl sm:text-5xl md:text-6xl font-heading font-black italic text-[#7BA4D0]/15 dark:text-white/5 group-hover:text-[#2E5E99]/25 transition-colors select-none pointer-events-none", hoverClass("duration-500"))}>
                    0{String(item.id).padStart(1, '0')}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4 sm:mb-5">
                      <div className={cn("w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white dark:bg-[#0D2440] border border-[#7BA4D0]/30 flex items-center justify-center text-[#2E5E99] dark:text-[#7BA4D0] shadow-xs group-hover:scale-105 group-hover:bg-[#2E5E99] group-hover:text-white transition-all", hoverClass("duration-300"))}>
                        {item.link.toLowerCase().includes(".mp4") ? (
                          <Video className="w-4 h-4 sm:w-5 sm:h-5" />
                        ) : (
                          <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                        )}
                      </div>
                      <span className="px-2.5 sm:px-3 py-1 rounded-full bg-[#E7F0FA] dark:bg-white/10 text-[11px] sm:text-xs font-heading font-black text-[#2E5E99] dark:text-[#7BA4D0] tracking-wide">
                        {item.date}
                      </span>
                    </div>

                    <div className="space-y-1.5 sm:space-y-2 mb-5 sm:mb-6">
                      <h4 className="text-base sm:text-lg md:text-xl font-heading font-bold text-[#0D2440] dark:text-white group-hover:text-[#2E5E99] dark:group-hover:text-[#7BA4D0] transition-colors leading-snug">
                        {item.particulars}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-[#0D2440]/60 dark:text-white/60">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="font-heading font-medium">
                          {item.link.toLowerCase().includes(".mp4") ? "Audio-Visual Media" : "Audited Statutory Filing"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 sm:pt-5 border-t border-[#7BA4D0]/15 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-3">
                    <button
                      onClick={() => handleOpenModal(item)}
                      className="px-3 sm:px-3.5 py-2 rounded-lg sm:rounded-xl text-xs font-heading font-bold text-[#0D2440] dark:text-white bg-white dark:bg-white/5 hover:bg-[#E7F0FA] dark:hover:bg-white/15 border border-[#7BA4D0]/30 transition-all flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#2E5E99] dark:text-[#7BA4D0]" />
                      Preview
                    </button>

                    <a
                      href={item.link}
                      download
                      className="px-3.5 sm:px-4 py-2 rounded-lg sm:rounded-xl text-xs font-heading font-bold text-white bg-[#0D2440] hover:bg-[#2E5E99] transition-all flex items-center justify-center gap-2 shadow-xs group/btn flex-1 sm:flex-initial"
                    >
                      <Download className="w-3.5 h-3.5 group-hover/btn:translate-y-0.5 transition-transform" />
                      {item.link.toLowerCase().includes(".mp4") ? "Download Video" : "Download PDF"}
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        )}

        {/* VIEW MODE 2: MINIMALIST CORPORATE LEDGER TABLE */}
        {viewMode === "ledger" && sortedData.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-5xl mx-auto rounded-2xl sm:rounded-3xl border border-[#7BA4D0]/25 bg-white dark:bg-[#0D2440]/40 overflow-hidden shadow-sm"
          >
            <div className="w-full overflow-hidden">
              <table className="w-full text-left border-collapse table-fixed sm:table-auto">
                <thead>
                  <tr className="border-b border-[#7BA4D0]/20 bg-[#F8FAFC] dark:bg-[#0D2440]/80 text-[10px] sm:text-[11px] font-heading font-bold text-[#0D2440]/70 dark:text-white/70 uppercase tracking-wider">
                    <th className="py-3 sm:py-4 px-4 sm:px-6 w-[140px] sm:w-[170px]">Financial Year</th>
                    <th className="py-3 sm:py-4 px-4 sm:px-6">Document Particulars</th>
                    <th className="py-3 sm:py-4 px-4 sm:px-6 text-right w-[130px] sm:w-[160px]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#7BA4D0]/15 text-xs text-[#0D2440] dark:text-white">
                  {sortedData.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-[#F1F6FB] dark:hover:bg-white/5 transition-colors group"
                    >
                      <td className="py-3.5 sm:py-4 px-4 sm:px-6 font-heading font-black text-xs sm:text-sm text-[#2E5E99] dark:text-[#7BA4D0] tracking-tight sm:tracking-wide whitespace-nowrap">
                        {item.date}
                      </td>

                      <td className="py-3.5 sm:py-4 px-4 sm:px-6">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#E7F0FA] dark:bg-white/10 flex items-center justify-center text-[#2E5E99] dark:text-[#7BA4D0] shrink-0">
                            {item.link.toLowerCase().includes(".mp4") ? (
                              <Video className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            ) : (
                              <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <span className="font-heading font-semibold text-xs sm:text-sm group-hover:text-[#2E5E99] dark:group-hover:text-[#7BA4D0] transition-colors block leading-tight truncate sm:whitespace-normal">
                              {item.particulars}
                            </span>
                            <span className="text-[10px] sm:text-[11px] font-heading text-[#0D2440]/50 dark:text-white/50 block sm:hidden">
                              {item.link.toLowerCase().includes(".mp4") ? "Official · MP4 Video" : "Audited · Official PDF"}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 sm:py-4 px-2.5 sm:px-6 text-right">
                        <div className="flex items-center justify-end gap-1.5 sm:gap-2">
                          <button
                            onClick={() => handleOpenModal(item)}
                            className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white dark:bg-white/10 border border-[#7BA4D0]/30 hover:border-[#2E5E99] text-[#0D2440] dark:text-white transition-all flex items-center justify-center shrink-0"
                            title="Preview Document"
                            aria-label={`Preview ${item.particulars}`}
                          >
                            <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2E5E99] dark:text-[#7BA4D0]" />
                          </button>
                          <a
                            href={item.link}
                            download
                            className="w-7 h-7 sm:w-auto sm:px-3.5 sm:py-2 rounded-lg bg-[#0D2440] hover:bg-[#2E5E99] text-white font-heading font-bold text-xs transition-all flex items-center justify-center gap-1.5 shrink-0"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">PDF</span>
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

      </div>

      <DrhpDisclaimerModal
        isOpen={isDisclaimerOpen}
        onConfirm={handleDisclaimerConfirm}
        onCancel={handleDisclaimerCancel}
        targetTitle={pendingDisclaimerItem?.particulars}
      />

      <GenericDocumentModal
        item={activeModalItem}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}

/* =========================================================================
   5. GENERIC INVESTOR LISTING (USED IN FINANCIAL RESULTS, SHAREHOLDING, ETC.)
   ========================================================================= */

export interface ListingItem {
  id: number | string;
  title: string;
  date?: string;
  period?: string;
  type?: string;
  status?: string;
  downloadUrl?: string;
  viewUrl?: string;
  link?: string;
}

export interface GenericInvestorListingProps {
  items: ListingItem[];
  sectionTitle?: string;
  category?: string;
  resultsCount?: number;
  resultsPeriod?: string;
}

export function GenericInvestorListing(props: GenericInvestorListingProps) {
  return (
    <React.Suspense fallback={<div className="py-16 text-center text-[#0D2440]/50 dark:text-white/50 font-heading font-medium">Loading archives...</div>}>
      <GenericInvestorListingInner {...props} />
    </React.Suspense>
  );
}

function GenericInvestorListingInner({ 
  items, 
  sectionTitle = "Disclosure Archive", 
  category = "Document",
  resultsPeriod = "Recent Disclosures"
}: GenericInvestorListingProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { isLaptop, revealDuration, staggerDelay, hoverClass } = useLaptopPacing();

  const sort = searchParams.get("sort") || "desc";
  const query = (searchParams.get("q") || "").toLowerCase().trim();
  const viewMode = searchParams.get("view") || "ledger";

  const [activeModalItem, setActiveModalItem] = useState<ListingItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingDisclaimerItem, setPendingDisclaimerItem] = useState<ListingItem | null>(null);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);

  const isDrhpAudioVisualItem = (item: ListingItem | null) => {
    if (!item?.title) return false;
    const lower = item.title.toLowerCase();
    return lower.includes("drhp audio-visual") || lower.includes("drhp audio visual");
  };

  const handleOpenModal = (item: ListingItem) => {
    if (isDrhpAudioVisualItem(item)) {
      setPendingDisclaimerItem(item);
      setIsDisclaimerOpen(true);
      return;
    }
    setActiveModalItem(item);
    setIsModalOpen(true);
  };

  const handleDisclaimerConfirm = () => {
    if (pendingDisclaimerItem) {
      setActiveModalItem(pendingDisclaimerItem);
      setIsModalOpen(true);
    }
    setIsDisclaimerOpen(false);
    setPendingDisclaimerItem(null);
  };

  const handleDisclaimerCancel = () => {
    setIsDisclaimerOpen(false);
    setPendingDisclaimerItem(null);
    toast.error("Access Restricted: Statutory confirmation is required to view DRHP Audio-Visual materials.");
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setActiveModalItem(null);
  };

  const clearFilters = () => {
    router.push(pathname, { scroll: false });
  };

  // Filtered & Sorted items
  const sortedItems = useMemo(() => {
    let list = [...items];

    if (query) {
      list = list.filter(
        (item) => 
          item.title.toLowerCase().includes(query) || 
          (item.period && item.period.toLowerCase().includes(query)) || 
          (item.date && item.date.toLowerCase().includes(query)) || 
          (item.type && item.type.toLowerCase().includes(query))
      );
    }

    return list.sort((a, b) => {
      if (a.date && b.date) {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        if (!isNaN(dateA) && !isNaN(dateB)) {
          return sort === "desc" ? dateB - dateA : dateA - dateB;
        }
      }
      return sort === "desc" ? -1 : 1;
    });
  }, [items, sort, query]);

  const isDefaultView = !query && sort === "desc";
  const flagshipItem = isDefaultView && sortedItems.length > 0 ? sortedItems[0] : null;
  const gridItems = sortedItems;

  return (
    <section className="py-10 sm:py-16 md:py-20 lg:py-24 bg-white dark:bg-[#071321] transition-colors relative">
      <div className="absolute inset-0 bg-[radial-gradient(#7BA4D0_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.12] dark:opacity-[0.08] pointer-events-none" />

      <div className="container-custom relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 sm:pb-8 border-b border-[#7BA4D0]/15 mb-8 sm:mb-10 gap-3 sm:gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] sm:text-[11px] font-heading font-black text-[#2E5E99] dark:text-[#7BA4D0] uppercase tracking-[0.25em]">
                {sectionTitle}
              </span>
              <span className="text-[10px] sm:text-[11px] px-2.5 py-0.5 rounded-full bg-[#E7F0FA] dark:bg-white/10 text-[#0D2440] dark:text-white font-heading font-bold">
                {sortedItems.length} {sortedItems.length === 1 ? "Record" : "Records"}
              </span>
            </div>
            <p className="text-xs text-[#0D2440]/60 dark:text-white/60 font-medium mt-0.5">
              Official filings & records for {resultsPeriod}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto text-xs font-semibold text-[#0D2440]/70 dark:text-white/70">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span className="font-heading font-bold text-[10px] sm:text-[11px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Audit Verified
            </span>
          </div>
        </div>

        {/* Empty State */}
        {sortedItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16 sm:py-20 px-6 rounded-2xl sm:rounded-3xl bg-[#F8FAFC] dark:bg-[#0D2440]/40 border border-[#7BA4D0]/20 max-w-xl mx-auto my-8"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#E7F0FA] dark:bg-[#0D2440] border border-[#7BA4D0]/30 flex items-center justify-center mx-auto mb-5 text-[#2E5E99]">
              <FileSpreadsheet className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-heading font-black text-[#0D2440] dark:text-white mb-2">
              No Disclosures Found
            </h3>
            <p className="text-xs text-[#0D2440]/60 dark:text-white/60 mb-6 leading-relaxed">
              No records match your query. Try resetting your search to browse all available disclosures.
            </p>
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D2440] hover:bg-[#2E5E99] text-white text-xs font-heading font-bold transition-all shadow-md"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Search
            </button>
          </motion.div>
        )}

        {/* VIEW MODE 1: EDITORIAL BENTO GRID */}
        {viewMode === "grid" && sortedItems.length > 0 && (
          <div className="space-y-6 sm:space-y-8">
            
            {/* FLAGSHIP SPOTLIGHT CARD (Light Blue Container with White Tactile Document) */}
            {flagshipItem && (
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#E7F0FA] dark:bg-[#0D2440] text-[#0D2440] dark:text-white border border-[#7BA4D0]/40 dark:border-[#7BA4D0]/30 shadow-xl shadow-[#2E5E99]/8 p-5 sm:p-8 md:p-10 lg:p-12 group transition-all"
              >
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#7BA4D0]/20 dark:bg-[#2E5E99]/25 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#2E5E99]/15 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
                  
                  {/* Left Column Information */}
                  <div className="lg:col-span-7 space-y-4 sm:space-y-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-heading font-bold text-[#0D2440]/65 dark:text-white/65 tracking-wider">
                        {flagshipItem.period || flagshipItem.date || resultsPeriod}
                      </span>
                    </div>

                    <div className="space-y-1.5 sm:space-y-2">
                      <h3 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-black tracking-tight text-[#0D2440] dark:text-white leading-tight">
                        {flagshipItem.title}
                      </h3>
                      <p className="text-xl sm:text-2xl lg:text-3xl font-heading font-black text-[#2E5E99] dark:text-[#7BA4D0] tracking-tight">
                        {flagshipItem.period || flagshipItem.date}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm md:text-base text-[#0D2440]/80 dark:text-white/80 max-w-xl leading-relaxed">
                      Official corporate disclosure document filed under statutory capital market requirements for institutional and retail stakeholders.
                    </p>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-1 sm:pt-2">
                      <div className="px-3 sm:px-3.5 py-1.5 rounded-lg sm:rounded-xl bg-white dark:bg-[#0D2440]/60 border border-[#7BA4D0]/30 dark:border-white/10 text-[11px] sm:text-xs font-heading font-medium text-[#0D2440] dark:text-white/90 shadow-2xs">
                        Classification: <span className="text-[#2E5E99] dark:text-[#7BA4D0] font-heading font-bold">{flagshipItem.type || category}</span>
                      </div>
                      <div className="px-3 sm:px-3.5 py-1.5 rounded-lg sm:rounded-xl bg-white dark:bg-[#0D2440]/60 border border-[#7BA4D0]/30 dark:border-white/10 text-[11px] sm:text-xs font-heading font-medium text-[#0D2440] dark:text-white/90 shadow-2xs">
                        Status: <span className="text-emerald-700 dark:text-emerald-400 font-heading font-bold">{flagshipItem.status || "Audited & Published"}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 sm:pt-4">
                      <a
                        href={flagshipItem.downloadUrl || flagshipItem.link || "/sample-report.pdf"}
                        download
                        className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3.5 rounded-xl sm:rounded-2xl bg-[#0D2440] hover:bg-[#2E5E99] text-white text-xs sm:text-sm font-heading font-bold uppercase tracking-wider transition-all flex items-center gap-2.5 shadow-lg group/btn hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <Download className="w-4 h-4 text-white group-hover/btn:translate-y-0.5 transition-transform" />
                        Download Official File
                      </a>

                      <button
                        onClick={() => handleOpenModal(flagshipItem)}
                        className="w-full sm:w-auto justify-center px-6 py-3.5 rounded-xl sm:rounded-2xl bg-white hover:bg-[#F4F8FD] dark:bg-[#0D2440] dark:hover:bg-white/10 border border-[#7BA4D0]/40 dark:border-white/20 text-[#0D2440] dark:text-white text-xs sm:text-sm font-heading font-bold transition-all flex items-center gap-2 shadow-sm hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <Eye className="w-4 h-4 text-[#2E5E99] dark:text-[#7BA4D0]" />
                        Document Preview
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Tactile Pure White Document Card */}
                  <div className="lg:col-span-5 flex justify-center lg:justify-end">
                    <div 
                      onClick={() => handleOpenModal(flagshipItem)}
                      className="cursor-pointer relative w-full max-w-sm aspect-[4/5] rounded-2xl sm:rounded-3xl bg-white text-[#0D2440] border border-[#7BA4D0]/35 p-5 sm:p-8 flex flex-col justify-between shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:border-[#2E5E99] group-hover:shadow-2xl"
                    >
                      <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-[#7BA4D0]/20">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-[#E7F0FA] border border-[#7BA4D0]/30 flex items-center justify-center text-[#2E5E99]">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[10px] font-heading font-bold tracking-widest uppercase text-[#0D2440]/60 block">
                              STATUTORY DOCKET
                            </span>
                            <span className="text-xs font-heading font-bold text-[#0D2440] tracking-wide">
                              J PAN TUBULAR
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="my-auto text-center space-y-2 py-4 sm:py-6">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#E7F0FA] border border-[#7BA4D0]/30 flex items-center justify-center mx-auto text-[#2E5E99] shadow-xs">
                          <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8" />
                        </div>
                        <p className="text-xl sm:text-2xl md:text-3xl font-heading font-black text-[#0D2440] tracking-tight pt-1.5 sm:pt-2">
                          {flagshipItem.period || flagshipItem.date}
                        </p>
                        <p className="text-[10px] font-heading font-bold uppercase tracking-widest text-[#0D2440]/55">
                          {flagshipItem.type || category}
                        </p>
                      </div>

                      <div className="pt-3 sm:pt-4 border-t border-[#7BA4D0]/20 flex items-center justify-between text-xs text-[#0D2440]/80">
                        <span className="font-heading font-bold text-[11px] sm:text-xs">Click to Inspect</span>
                        <div className="w-7 h-7 rounded-full bg-[#E7F0FA] flex items-center justify-center group-hover:bg-[#2E5E99] group-hover:text-white transition-colors">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* Archival Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {gridItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: isLaptop ? Math.min(idx % 6, 5) * staggerDelay(0.05) : idx * 0.05, duration: revealDuration(0.5), ease: [0.16, 1, 0.3, 1] }}
                  className={cn("group relative bg-[#F8FAFC] dark:bg-[#0D2440]/30 hover:bg-white dark:hover:bg-[#0D2440]/70 border border-[#7BA4D0]/25 hover:border-[#2E5E99] dark:hover:border-[#7BA4D0] rounded-2xl sm:rounded-3xl p-5 sm:p-7 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-xl shadow-xs", hoverClass("duration-300"))}
                >
                  <div className={cn("absolute top-4 sm:top-5 right-5 sm:right-6 text-4xl sm:text-5xl md:text-6xl font-heading font-black italic text-[#7BA4D0]/15 dark:text-white/5 group-hover:text-[#2E5E99]/25 transition-colors select-none pointer-events-none", hoverClass("duration-500"))}>
                    0{String(item.id).padStart(1, '0')}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4 sm:mb-5">
                      <div className={cn("w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white dark:bg-[#0D2440] border border-[#7BA4D0]/30 flex items-center justify-center text-[#2E5E99] dark:text-[#7BA4D0] shadow-xs group-hover:scale-105 group-hover:bg-[#2E5E99] group-hover:text-white transition-all", hoverClass("duration-300"))}>
                        <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <span className="px-2.5 sm:px-3 py-1 rounded-full bg-[#E7F0FA] dark:bg-white/10 text-[11px] sm:text-xs font-heading font-black text-[#2E5E99] dark:text-[#7BA4D0] tracking-wide">
                        {item.period || item.date}
                      </span>
                    </div>

                    <div className="space-y-1.5 sm:space-y-2 mb-5 sm:mb-6">
                      <h4 className="text-base sm:text-lg md:text-xl font-heading font-bold text-[#0D2440] dark:text-white group-hover:text-[#2E5E99] dark:group-hover:text-[#7BA4D0] transition-colors leading-snug">
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-[#0D2440]/60 dark:text-white/60">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="font-heading font-medium">{item.type || category}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 sm:pt-5 border-t border-[#7BA4D0]/15 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-3">
                    <button
                      onClick={() => handleOpenModal(item)}
                      className="px-3 sm:px-3.5 py-2 rounded-lg sm:rounded-xl text-xs font-heading font-bold text-[#0D2440] dark:text-white bg-white dark:bg-white/5 hover:bg-[#E7F0FA] dark:hover:bg-white/15 border border-[#7BA4D0]/30 transition-all flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#2E5E99] dark:text-[#7BA4D0]" />
                      Preview
                    </button>

                    <a
                      href={item.downloadUrl || item.link || "/sample-report.pdf"}
                      download
                      className="px-3.5 sm:px-4 py-2 rounded-lg sm:rounded-xl text-xs font-heading font-bold text-white bg-[#0D2440] hover:bg-[#2E5E99] transition-all flex items-center justify-center gap-2 shadow-xs group/btn flex-1 sm:flex-initial"
                    >
                      <Download className="w-3.5 h-3.5 group-hover/btn:translate-y-0.5 transition-transform" />
                      Download
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        )}

        {/* VIEW MODE 2: MINIMALIST CORPORATE LEDGER TABLE */}
        {viewMode === "ledger" && sortedItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-5xl mx-auto rounded-2xl sm:rounded-3xl border border-[#7BA4D0]/25 bg-white dark:bg-[#0D2440]/40 overflow-hidden shadow-sm"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#7BA4D0]/20 bg-[#F8FAFC] dark:bg-[#0D2440]/80 text-[10px] sm:text-[11px] font-heading font-bold text-[#0D2440]/70 dark:text-white/70 uppercase tracking-wider">
                    <th className="py-3 px-3.5 sm:py-4 sm:px-6">Period / Date</th>
                    <th className="py-3 px-3.5 sm:py-4 sm:px-6">Document Title</th>
                    <th className="py-3 px-3.5 sm:py-4 sm:px-6 hidden sm:table-cell">Classification</th>
                    <th className="py-3 px-3.5 sm:py-4 sm:px-6 hidden md:table-cell">Status</th>
                    <th className="py-3 px-3.5 sm:py-4 sm:px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#7BA4D0]/15 text-xs text-[#0D2440] dark:text-white">
                  {sortedItems.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-[#F1F6FB] dark:hover:bg-white/5 transition-colors group"
                    >
                      <td className="py-3 px-3.5 sm:py-4 sm:px-6 font-heading font-black text-xs sm:text-sm text-[#2E5E99] dark:text-[#7BA4D0] tracking-wide whitespace-nowrap">
                        {item.period || item.date}
                      </td>

                      <td className="py-3 px-3.5 sm:py-4 sm:px-6">
                        <div className="flex items-center gap-2.5 sm:gap-3">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#E7F0FA] dark:bg-white/10 flex items-center justify-center text-[#2E5E99] dark:text-[#7BA4D0] shrink-0">
                            <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </div>
                          <div>
                            <span className="font-heading font-semibold text-xs sm:text-sm group-hover:text-[#2E5E99] dark:group-hover:text-[#7BA4D0] transition-colors block leading-snug">
                              {item.title}
                            </span>
                            <span className="text-[10px] sm:text-[11px] font-heading text-[#0D2440]/50 dark:text-white/50 sm:hidden">
                              {item.type || category}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-3.5 sm:py-4 sm:px-6 hidden sm:table-cell font-heading font-semibold text-xs text-[#0D2440]/70 dark:text-white/70">
                        {item.type || category}
                      </td>

                      <td className="py-3 px-3.5 sm:py-4 sm:px-6 hidden md:table-cell">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-heading text-[10px] font-bold uppercase tracking-wider">
                          <CheckCircle2 className="w-3 h-3" />
                          {item.status || "Published"}
                        </div>
                      </td>

                      <td className="py-3 px-3.5 sm:py-4 sm:px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenModal(item)}
                            className="p-2 rounded-lg bg-white dark:bg-white/10 border border-[#7BA4D0]/30 hover:border-[#2E5E99] text-[#0D2440] dark:text-white transition-all"
                            title="Preview Document"
                            aria-label={`Preview ${item.title}`}
                          >
                            <Eye className="w-4 h-4 text-[#2E5E99] dark:text-[#7BA4D0]" />
                          </button>
                          <a
                            href={item.downloadUrl || item.link || "/sample-report.pdf"}
                            download
                            className="px-3.5 py-2 rounded-lg bg-[#0D2440] hover:bg-[#2E5E99] text-white font-heading font-bold text-xs transition-all flex items-center gap-1.5"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">File</span>
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

      </div>

      <DrhpDisclaimerModal
        isOpen={isDisclaimerOpen}
        onConfirm={handleDisclaimerConfirm}
        onCancel={handleDisclaimerCancel}
        targetTitle={pendingDisclaimerItem?.title}
      />

      <GenericDocumentModal
        item={activeModalItem}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}
