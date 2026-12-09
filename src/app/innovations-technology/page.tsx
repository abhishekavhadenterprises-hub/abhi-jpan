"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Sparkles, Cog, Zap, ShieldCheck, Layers } from "lucide-react";
import { PremiumHero } from "@/components/ui/PremiumHero";

const technologyItems = [
  {
    icon: Cog,
    title: "Automated CNC & Tube Forming",
    description:
      "Multi-axis CNC bending, hydroforming, and precision end-forming systems delivering tight tolerances for complex automotive and industrial tubular assemblies.",
  },
  {
    icon: Zap,
    title: "Robotic Welding & Brazing",
    description:
      "High-repeatability robotic TIG/MIG welding and controlled-atmosphere brazing cells ensuring leak-proof joints and consistent metallurgical integrity.",
  },
  {
    icon: ShieldCheck,
    title: "Inline Automated Inspection",
    description:
      "Vision-guided dimensional checks, 100% pressure/leak testing, and digital traceability integrated directly into our production lines.",
  },
];

const innovationItems = [
  {
    icon: Cpu,
    title: "Smart Manufacturing & IIoT",
    description:
      "Real-time machine telemetry, predictive maintenance, and digital shop-floor dashboards driving zero-defect throughput across all facilities.",
  },
  {
    icon: Layers,
    title: "Lightweighting & Material R&D",
    description:
      "Collaborative engineering with OEMs to optimize wall thickness, high-strength alloys, and corrosion-resistant coatings for next-gen mobility.",
  },
  {
    icon: Sparkles,
    title: "Sustainable Process Engineering",
    description:
      "Closed-loop coolant filtration, energy-efficient induction heating, and scrap-reduction tooling designed for cleaner, greener manufacturing.",
  },
];

export default function InnovationsTechnologyPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-black">
      <PremiumHero
        title="Innovations &"
        subtitle="Technology."
        description="Advancing precision tubular engineering through automated manufacturing, smart shop-floor telemetry, and continuous process innovation."
        imageSrc="/images/quality-hero-cinematic.jpg"
        laptopOptimized
      />

      {/* Section 1: Technology */}
      <section className="py-12 md:py-20 bg-white dark:bg-black border-b border-zinc-200 dark:border-zinc-800">
        <div className="container-custom">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 dark:text-red-500">
              Core Capabilities
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Manufacturing Technology
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400">
              High-precision equipment and automated processes engineered for repeatability, speed, and zero-defect output.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {technologyItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50"
                >
                  <div className="w-11 h-11 rounded-xl bg-red-600/10 text-red-600 dark:text-red-500 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Innovation */}
      <section className="py-12 md:py-20 bg-zinc-50 dark:bg-zinc-950">
        <div className="container-custom">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 dark:text-red-500">
              Future Ready
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Engineering Innovation
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400">
              Continuous R&amp;D, digital integration, and sustainable engineering practices shaping the next generation of tubular components.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {innovationItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60"
                >
                  <div className="w-11 h-11 rounded-xl bg-red-600/10 text-red-600 dark:text-red-500 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
