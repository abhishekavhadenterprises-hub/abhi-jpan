"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollWipeHeading } from "@/components/ui/ScrollWipeHeading";

const eventsData = [
  {
    "id": 1,
    "title": "ACREX - 2026",
    "thumbnail": "/Event images/ACREX - 2026/sd.jpeg",
    "images": [
      "/Event images/ACREX - 2026/sd.jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-12 at 11.51.39 AM.jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-12 at 11.51.46 AM.jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-14 at 4.45.58 PM (1).jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-14 at 4.45.58 PM.jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-14 at 4.46.24 PM.jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-14 at 4.46.25 PM (1).jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-14 at 4.46.25 PM.jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-14 at 4.46.26 PM.jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-16 at 10.07.45 AM.jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-16 at 10.07.47 AM (1).jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-16 at 10.07.47 AM.jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-16 at 10.07.48 AM (1).jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-16 at 10.07.48 AM (2).jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-16 at 10.07.48 AM (3).jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-16 at 10.07.48 AM.jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-16 at 10.07.49 AM.jpeg",
      "/Event images/ACREX - 2026/WhatsApp Image 2026-03-16 at 10.08.32 AM.jpeg"
    ]
  },
  {
    "id": 2,
    "title": "Fire Safety - 2026",
    "thumbnail": "/Event images/Fire Safety - 2026/WhatsApp Image 2026-02-20 at 9.09.46 AM.jpeg",
    "images": [
      "/Event images/Fire Safety - 2026/WhatsApp Image 2026-02-20 at 9.09.46 AM.jpeg",
      "/Event images/Fire Safety - 2026/WhatsApp Image 2026-02-20 at 9.10.22 AM.jpeg",
      "/Event images/Fire Safety - 2026/WhatsApp Image 2026-02-20 at 9.27.29 AM (1).jpeg",
      "/Event images/Fire Safety - 2026/WhatsApp Image 2026-02-20 at 9.27.29 AM (2).jpeg",
      "/Event images/Fire Safety - 2026/WhatsApp Image 2026-02-20 at 9.27.29 AM.jpeg",
      "/Event images/Fire Safety - 2026/WhatsApp Image 2026-02-20 at 9.27.30 AM (1).jpeg",
      "/Event images/Fire Safety - 2026/WhatsApp Image 2026-02-20 at 9.27.30 AM.jpeg",
      "/Event images/Fire Safety - 2026/WhatsApp Image 2026-02-20 at 9.27.31 AM (1).jpeg",
      "/Event images/Fire Safety - 2026/WhatsApp Image 2026-02-20 at 9.27.31 AM.jpeg",
      "/Event images/Fire Safety - 2026/WhatsApp Image 2026-02-20 at 9.27.32 AM (1).jpeg",
      "/Event images/Fire Safety - 2026/WhatsApp Image 2026-02-20 at 9.27.32 AM.jpeg",
      "/Event images/Fire Safety - 2026/WhatsApp Image 2026-02-20 at 9.27.33 AM (1).jpeg",
      "/Event images/Fire Safety - 2026/WhatsApp Image 2026-02-20 at 9.27.33 AM.jpeg"
    ]
  },
  {
    "id": 3,
    "title": "Health Check Up",
    "thumbnail": "/Event images/Health Check Up/WhatsApp Image 2025-12-19 at 12.57.09 PM.jpeg",
    "images": [
      "/Event images/Health Check Up/WhatsApp Image 2025-12-19 at 12.57.09 PM.jpeg",
      "/Event images/Health Check Up/WhatsApp Image 2025-12-19 at 12.57.13 PM.jpeg",
      "/Event images/Health Check Up/WhatsApp Image 2025-12-19 at 12.57.15 PM.jpeg",
      "/Event images/Health Check Up/WhatsApp Image 2025-12-19 at 12.57.16 PM.jpeg"
    ]
  },
  {
    "id": 4,
    "title": "Health Talk",
    "thumbnail": "/Event images/Health Talk/WhatsApp Image 2025-12-20 at 9.24.45 AM (1).jpeg",
    "images": [
      "/Event images/Health Talk/WhatsApp Image 2025-12-20 at 9.24.45 AM (1).jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-20 at 9.24.45 AM.jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-20 at 9.24.46 AM (1).jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-20 at 9.24.46 AM (2).jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-20 at 9.24.46 AM.jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-20 at 9.24.47 AM (1).jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-20 at 9.24.47 AM (2).jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-20 at 9.24.47 AM.jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-22 at 3.07.11 PM.jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-22 at 3.07.12 PM (1).jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-22 at 3.07.12 PM (2).jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-22 at 3.07.12 PM.jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-22 at 3.07.13 PM (1).jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-22 at 3.07.13 PM (2).jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-22 at 3.07.13 PM.jpeg",
      "/Event images/Health Talk/WhatsApp Image 2025-12-22 at 3.07.14 PM.jpeg"
    ]
  },
  {
    "id": 5,
    "title": "ISO Training - 2026",
    "thumbnail": "/Event images/ISO Training - 2026/WhatsApp Image 2026-02-04 at 3.36.41 PM (1).jpeg",
    "images": [
      "/Event images/ISO Training - 2026/WhatsApp Image 2026-02-04 at 3.36.41 PM (1).jpeg",
      "/Event images/ISO Training - 2026/WhatsApp Image 2026-02-04 at 3.36.41 PM.jpeg",
      "/Event images/ISO Training - 2026/WhatsApp Image 2026-02-04 at 3.36.42 PM (1).jpeg",
      "/Event images/ISO Training - 2026/WhatsApp Image 2026-02-04 at 3.36.42 PM (2).jpeg",
      "/Event images/ISO Training - 2026/WhatsApp Image 2026-02-04 at 3.36.42 PM.jpeg",
      "/Event images/ISO Training - 2026/WhatsApp Image 2026-02-04 at 3.36.43 PM.jpeg"
    ]
  },
  {
    "id": 6,
    "title": "POSH - March 2026",
    "thumbnail": "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.04 PM.jpeg",
    "images": [
      "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.04 PM.jpeg",
      "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.06 PM (1).jpeg",
      "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.06 PM.jpeg",
      "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.07 PM (1).jpeg",
      "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.07 PM (2).jpeg",
      "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.07 PM.jpeg",
      "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.08 PM (1).jpeg",
      "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.08 PM (2).jpeg",
      "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.08 PM.jpeg",
      "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.09 PM (1).jpeg",
      "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.09 PM (2).jpeg",
      "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.09 PM.jpeg",
      "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.10 PM (1).jpeg",
      "/Event images/POSH - March 2026/WhatsApp Image 2026-03-14 at 4.15.10 PM.jpeg"
    ]
  },
  {
    "id": 7,
    "title": "POSH December",
    "thumbnail": "/Event images/POSH December/WhatsApp Image 2025-12-12 at 10.37.29 AM (1).jpeg",
    "images": [
      "/Event images/POSH December/WhatsApp Image 2025-12-12 at 10.37.29 AM (1).jpeg",
      "/Event images/POSH December/WhatsApp Image 2025-12-12 at 10.37.29 AM.jpeg",
      "/Event images/POSH December/WhatsApp Image 2025-12-12 at 10.37.30 AM (1).jpeg",
      "/Event images/POSH December/WhatsApp Image 2025-12-12 at 10.37.30 AM (2).jpeg",
      "/Event images/POSH December/WhatsApp Image 2025-12-12 at 10.37.30 AM.jpeg",
      "/Event images/POSH December/WhatsApp Image 2025-12-12 at 10.37.31 AM (1).jpeg",
      "/Event images/POSH December/WhatsApp Image 2025-12-12 at 10.37.31 AM.jpeg"
    ]
  },
  {
    "id": 8,
    "title": "HOLI - 2026",
    "thumbnail": "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.16 PM.jpeg",
    "images": [
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.16 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.17 PM (1).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.17 PM (2).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.17 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.18 PM (1).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.18 PM (2).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.18 PM (3).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.18 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.19 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.21 PM (1).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.21 PM (2).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.21 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.22 PM (1).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.22 PM (2).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.22 PM (3).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.22 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.29 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.30 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.35 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.43 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.09.53 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.10.01 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.10.06 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.10.09 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.10.14 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.10.24 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-03 at 9.10.29 PM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-05 at 8.58.29 AM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-05 at 9.21.04 AM (1).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-05 at 9.21.04 AM (2).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-05 at 9.21.04 AM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-05 at 9.21.05 AM (1).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-05 at 9.21.05 AM (2).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-05 at 9.21.05 AM (3).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-05 at 9.21.05 AM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-05 at 9.21.06 AM (1).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-05 at 9.21.06 AM (2).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-05 at 9.21.06 AM (3).jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-05 at 9.21.06 AM.jpeg",
      "/Event images/HOLI - 2026/WhatsApp Image 2026-03-05 at 9.21.07 AM.jpeg"
    ]
  },
  {
    "id": 9,
    "title": "Vishwakarma Pooja",
    "thumbnail": "/images/events/vishwakarma-pooja/1789624844098.jpeg",
    "images": [
      "/images/events/vishwakarma-pooja/1789624844098.jpeg",
      "/images/events/vishwakarma-pooja/1789624844140.jpeg",
      "/images/events/vishwakarma-pooja/1789624844274.jpeg",
      "/images/events/vishwakarma-pooja/1789624844433.jpeg",
      "/images/events/vishwakarma-pooja/1789624844592.jpeg",
      "/images/events/vishwakarma-pooja/1789624844617.jpeg"
    ]
  },
  {
    "id": 10,
    "title": "Independence Day - 2026",
    "thumbnail": "/images/events/independence-day-2026/1769408437447.jpeg",
    "images": [
      "/images/events/independence-day-2026/1769408437447.jpeg",
      "/images/events/independence-day-2026/1769408437524.jpeg",
      "/images/events/independence-day-2026/1769408438633.jpeg",
      "/images/events/independence-day-2026/1786940327546.jpeg",
      "/images/events/independence-day-2026/1786940328238.jpeg"
    ]
  },
  {
    "id": 11,
    "title": "Diwali - 2026",
    "thumbnail": "/images/events/diwali-2026/WhatsApp Image 2026-12-12 at 10.09.43 (1).jpeg",
    "images": [
      "/images/events/diwali-2026/WhatsApp Image 2026-12-12 at 10.09.43 (1).jpeg",
      "/images/events/diwali-2026/WhatsApp Image 2026-12-12 at 10.09.43.jpeg",
      "/images/events/diwali-2026/WhatsApp Image 2026-12-12 at 10.09.44 (1).jpeg",
      "/images/events/diwali-2026/WhatsApp Image 2026-12-12 at 10.09.44.jpeg",
      "/images/events/diwali-2026/WhatsApp Image 2026-12-12 at 10.09.45 (1).jpeg",
      "/images/events/diwali-2026/WhatsApp Image 2026-12-12 at 10.09.45 (2).jpeg",
      "/images/events/diwali-2026/WhatsApp Image 2026-12-12 at 10.09.45 (3).jpeg",
      "/images/events/diwali-2026/WhatsApp Image 2026-12-12 at 10.09.45.jpeg",
      "/images/events/diwali-2026/WhatsApp Image 2026-12-12 at 10.09.46 (1).jpeg",
      "/images/events/diwali-2026/WhatsApp Image 2026-12-12 at 10.09.46 (2).jpeg",
      "/images/events/diwali-2026/WhatsApp Image 2026-12-12 at 10.09.46.jpeg",
      "/images/events/diwali-2026/WhatsApp Image 2026-12-12 at 10.09.47.jpeg"
    ]
  },
  {
    "id": 12,
    "title": "Corporate Social Responsibility",
    "thumbnail": "/images/events/csr/WhatsApp Image 2026-08-03 at 12.06.00 (1).jpeg",
    "images": [
      "/images/events/csr/WhatsApp Image 2026-08-03 at 12.06.00 (1).jpeg",
      "/images/events/csr/WhatsApp Image 2026-08-03 at 12.06.00.jpeg",
      "/images/events/csr/WhatsApp Image 2026-08-03 at 12.06.01 (1).jpeg",
      "/images/events/csr/WhatsApp Image 2026-08-03 at 12.06.01.jpeg",
      "/images/events/csr/WhatsApp Image 2026-08-03 at 12.06.02 (1).jpeg",
      "/images/events/csr/WhatsApp Image 2026-08-03 at 12.06.02.jpeg",
      "/images/events/csr/WhatsApp Image 2026-12-04 at 9.45.46 PM.jpeg",
      "/images/events/csr/WhatsApp Image 2026-12-04 at 9.45.47 PM (1).jpeg",
      "/images/events/csr/WhatsApp Image 2026-12-04 at 9.45.47 PM.jpeg"
    ]
  }
];

export function EventPhotos() {
  const [selectedEvent, setSelectedEvent] = useState<typeof eventsData[0] | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle body scroll locking safely
  useEffect(() => {
    if (selectedEvent) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = ""; // reset completely
    }

    // Cleanup function ensures scrolling is restored when component unmounts
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedEvent]);

  // Handle keyboard events (Esc to close, Left/Right arrow to navigate)
  useEffect(() => {
    if (!selectedEvent) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedEvent(null);
      } else if (e.key === "ArrowRight") {
        setCurrentImageIndex((prev) => (prev + 1) % selectedEvent.images.length);
      } else if (e.key === "ArrowLeft") {
        setCurrentImageIndex((prev) => 
          prev === 0 ? selectedEvent.images.length - 1 : prev - 1
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedEvent]);

  const openLightbox = (eventItem: typeof eventsData[0]) => {
    setSelectedEvent(eventItem);
    setCurrentImageIndex(0);
  };

  const closeLightbox = () => {
    setSelectedEvent(null);
  };

  // Touch swipe gesture tracking for mobile / phone finger scrolling
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchDeltaXRef = useRef<number>(0);
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [isSwiping, setIsSwiping] = useState<boolean>(false);
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Automatically keep active thumbnail centered in view on navigation
  useEffect(() => {
    if (selectedEvent && thumbnailRefs.current[currentImageIndex]) {
      thumbnailRefs.current[currentImageIndex]?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [currentImageIndex, selectedEvent]);

  const nextImage = (e?: React.MouseEvent | React.TouchEvent) => {
    e?.stopPropagation();
    if (selectedEvent) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedEvent.images.length);
    }
  };

  const prevImage = (e?: React.MouseEvent | React.TouchEvent) => {
    e?.stopPropagation();
    if (selectedEvent) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedEvent.images.length - 1 : prev - 1
      );
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
    touchDeltaXRef.current = 0;
    setIsSwiping(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const deltaX = e.touches[0].clientX - touchStartXRef.current;
    const deltaY = e.touches[0].clientY - touchStartYRef.current;

    // Detect horizontal swipe gesture
    if (Math.abs(deltaX) > Math.abs(deltaY) || Math.abs(deltaX) > 10) {
      touchDeltaXRef.current = deltaX;
      setDragOffset(deltaX * 0.7);
    }
  };

  const handleTouchEnd = () => {
    setIsSwiping(false);
    const deltaX = touchDeltaXRef.current;
    const threshold = 40; // 40px minimum swipe distance

    if (deltaX < -threshold) {
      nextImage();
    } else if (deltaX > threshold) {
      prevImage();
    }

    touchStartXRef.current = null;
    touchStartYRef.current = null;
    touchDeltaXRef.current = 0;
    setDragOffset(0);
  };

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-black transition-colors">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 flex flex-col items-center">
          <div className="mb-4 overflow-visible flex flex-col items-center w-full">
            <ScrollWipeHeading
              as="h2"
              className="text-3xl sm:text-4xl md:text-5xl font-heading font-black text-[#0D2440] dark:text-white leading-[1.18] tracking-tight block mx-auto text-center"
              revealedColor="currentColor"
              wipingColor="#2E5E99"
              unrevealedColor="rgba(148, 163, 184, 0.4)"
            >
              Exhibition & Event
            </ScrollWipeHeading>
            <div className="pt-1 pb-2 px-4 pr-6 overflow-visible inline-block bg-gradient-to-r from-[#0D2440] via-[#2E5E99] to-[#7BA4D0] dark:from-white dark:via-blue-200 dark:to-[#7BA4D0] bg-clip-text text-transparent italic font-light text-3xl sm:text-4xl md:text-5xl font-heading tracking-tight text-center">
              Visual Archives
            </div>
          </div>
          <p className="text-[#0D2440]/70 dark:text-silver/70 text-sm sm:text-base leading-relaxed">
            Glimpses from our recent exhibitions, training sessions, and corporate milestones.
          </p>
        </div>

        {/* Gallery Cards: 4-column grid on desktop, 2-column on tablet, single column stack on mobile */}
        <div className="flex flex-col justify-between w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 py-2 gap-4 sm:gap-6 w-full">
            {eventsData.map((item) => (
              <div 
                key={item.id} 
                className="group relative cursor-pointer overflow-hidden rounded-2xl sm:rounded-3xl bg-[#F8FAFC] dark:bg-[#0D2440]/30 transition-all duration-500 border border-[#7BA4D0]/25 hover:border-[#2E5E99] dark:hover:border-[#7BA4D0] w-full flex flex-col justify-between shadow-xs hover:shadow-xl hover:shadow-[#2E5E99]/5"
                onClick={() => openLightbox(item)}
              >
                <div className="aspect-square relative overflow-hidden shrink-0 bg-slate-100 dark:bg-[#0D2440]">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2440]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 rounded-2xl bg-white/90 dark:bg-[#0D2440]/90 text-[#0D2440] dark:text-white flex items-center justify-center backdrop-blur-md shadow-md border border-[#7BA4D0]/30">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-white dark:bg-[#0D2440]/40 border-t border-[#7BA4D0]/20 group-hover:border-[#2E5E99]/40 transition-colors flex-grow flex flex-col justify-center">
                  <h3 className="text-sm sm:text-base font-heading font-bold text-[#0D2440] dark:text-white text-center truncate">{item.title}</h3>
                  <p className="text-xs font-heading font-semibold text-[#2E5E99] dark:text-[#7BA4D0] text-center mt-1">{item.images.length} Photos</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox / Modal */}
      {selectedEvent && mounted && createPortal(
        <div className="fixed inset-0 z-[9999] flex flex-col bg-[#050505] overflow-hidden animate-in fade-in duration-300">
          
          {/* Top Header Bar */}
          <div className="flex items-center justify-between px-3 sm:px-6 py-2.5 sm:py-4 border-b border-white/10 bg-black/50 backdrop-blur-md shrink-0">
            <div className="flex items-center gap-3 sm:gap-6 min-w-0">
              <button 
                onClick={closeLightbox}
                className="group flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 bg-white/5 hover:bg-[#2E5E99] text-white rounded-lg sm:rounded-xl border border-white/10 hover:border-[#2E5E99] transition-all duration-300 shrink-0"
              >
                <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:-translate-x-1" />
                <span className="text-[10px] sm:text-xs font-heading font-bold uppercase tracking-wider sm:tracking-widest hidden xs:inline">Back</span>
                <span className="text-[10px] sm:text-xs font-heading font-bold uppercase tracking-wider sm:tracking-widest hidden sm:inline"> to Events</span>
              </button>
              <div className="hidden md:block w-px h-8 bg-white/20" />
              <div className="min-w-0">
                 <h3 className="text-sm sm:text-lg md:text-xl font-heading font-bold text-white leading-tight truncate">{selectedEvent.title}</h3>
                 <p className="text-[#7BA4D0] text-[10px] sm:text-xs font-medium mt-0.5 sm:mt-1.5 uppercase tracking-wider sm:tracking-widest">
                   {currentImageIndex + 1} / {selectedEvent.images.length}
                 </p>
              </div>
            </div>
            
            <button 
              onClick={closeLightbox}
              className="p-1.5 sm:p-2.5 bg-white/5 hover:bg-[#2E5E99] text-white rounded-lg sm:rounded-xl border border-white/10 hover:border-[#2E5E99] transition-all duration-300 shrink-0 ml-2"
              aria-label="Close gallery"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Main Content Area with Touch Finger Swiping */}
          <div 
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            className="relative flex-1 min-h-0 flex items-center justify-center w-full p-2 sm:p-4 md:p-8 touch-pan-y select-none"
          >
            <button 
              onClick={prevImage}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-2 sm:p-3.5 md:p-4 bg-black/40 sm:bg-white/5 hover:bg-[#2E5E99] text-white rounded-lg sm:rounded-xl transition-all duration-300 z-50 backdrop-blur-md border border-white/10 hover:border-[#2E5E99]"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8" />
            </button>

            <button 
              onClick={nextImage}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-2 sm:p-3.5 md:p-4 bg-black/40 sm:bg-white/5 hover:bg-[#2E5E99] text-white rounded-lg sm:rounded-xl transition-all duration-300 z-50 backdrop-blur-md border border-white/10 hover:border-[#2E5E99]"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8" />
            </button>

            <div 
              style={{
                transform: dragOffset !== 0 ? `translateX(${dragOffset}px)` : undefined,
                transition: isSwiping ? "none" : "transform 0.25s ease-out"
              }}
              className="relative w-full h-full max-w-5xl max-h-full animate-in zoom-in-95 duration-300 cursor-grab active:cursor-grabbing"
            >
              <Image
                src={selectedEvent.images[currentImageIndex]}
                alt={`${selectedEvent.title} - ${currentImageIndex + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 85vw, 1200px"
                className="object-contain select-none pointer-events-none"
                priority
              />
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="bg-black/80 backdrop-blur-xl border-t border-white/10 p-4 shrink-0">
            <div className="flex items-center gap-3 overflow-x-auto custom-scrollbar pb-2 px-4 max-w-7xl mx-auto">
              {selectedEvent.images.map((img, idx) => (
                <button
                  key={idx}
                  ref={(el) => { thumbnailRefs.current[idx] = el; }}
                  onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(idx); }}
                  className={cn(
                    "relative w-28 h-20 shrink-0 rounded-sm overflow-hidden border-2 transition-all duration-300",
                    currentImageIndex === idx ? "border-gold opacity-100 scale-105" : "border-transparent opacity-40 hover:opacity-100"
                  )}
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
