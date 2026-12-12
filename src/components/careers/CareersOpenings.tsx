"use client";

import React, { useRef } from "react";
import { ArrowRight, Briefcase } from "lucide-react";
import { motion, useInView, Variants } from "framer-motion";
import { ScrollWipeHeading } from "@/components/ui/ScrollWipeHeading";
import { useLaptopPacing } from "@/hooks/useLaptopPacing";

const jobs = [
  {
    id: 1,
    title: "Sales Executive",
    postDate: "18 Oct 2025",
    qualification: "Graduate",
    experience: "0 to 2 Years",
    description:
      "We are looking for an experienced or Fresher Sales professional to handle sales. Excellent Communication skill, Pleasant Personality. Knowledge should be Advance Excel, Excellent English communication skill. Own vehicle. If you are looking for job share your updated CV on careers@jpantubular.com",
  },
  {
    id: 2,
    title: "NPD Engineer",
    postDate: "18 Oct 2025",
    qualification: "B-Tech/Diploma Mechanical",
    experience: "2 to 4 Years",
    description:
      "The NPD Engineer will be responsible for developing new products from concept to production, ensuring technical feasibility, cost-effectiveness, and alignment with customer and company requirements. The role involves close collaboration with design, production, quality, and supply chain teams. If you are looking for job share your updated CV on careers@jpantubular.com",
  },
  {
    id: 3,
    title: "Cost Accountant",
    postDate: "18 Oct 2025",
    qualification: "ICWA or CMA Qualified",
    experience: "3 to 7 Years",
    description:
      "We are seeking an experienced Cost Accountant who is ICWA or CMA qualified, with 3–7 years of relevant experience in a manufacturing environment. The ideal candidate will be responsible for implementing cost control systems, preparing cost reports, analyzing variances, and supporting strategic pricing and budgeting decisions. If you are looking for job share your updated CV on careers@jpantubular.com",
  },
  {
    id: 4,
    title: "Account Executive",
    postDate: "18 Oct 2025",
    qualification: "B.Com / M.Com",
    experience: "3 To 5 Years",
    description:
      "Knowledge of TDS, Knowledge of GST Structure (Reco,2B,R1,3B), Knowledge of Payment & Receivable, Knowledge of Bank Keeping, Knowledge of Balance sheet, Knowledge of Net Banking, Strong Communication skills, Knowledge of MIS, Knowledge should be Advance Excel. If you are looking for job share your updated CV on careers@jpantubular.com",
  },
  {
    id: 5,
    title: "Production Engineer",
    postDate: "18 Oct 2025",
    qualification: "B.Tech / Diploma",
    experience: "0 To 2 Years",
    description:
      "We are seeking an energetic and detail-oriented Production Engineer with 0–2 years of experience (or fresher with strong fundamentals) to join our production team. The ideal candidate will assist in daily manufacturing operations, production planning, process improvements, and quality adherence on the shop floor. If you are looking for job share your updated CV on careers@jpantubular.com",
  },
  {
    id: 6,
    title: "Sr. Sales Manager",
    postDate: "18 Oct 2025",
    qualification: "B.Tech, MBA (Marketing)",
    experience: "9 To 12 Years",
    description:
      "We are looking for an ambitious Senior Manager – Sales & Marketing with proven expertise in the HVAC/manufacturing industry. This is a leadership role where you'll be responsible for scaling our sales performance, building market presence, and driving growth strategies across national and international markets. If you are looking for job share your updated CV on careers@jpantubular.com",
  },
];

export function CareersOpenings() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-80px" });
  const { revealDuration, staggerDelay } = useLaptopPacing();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay(0.08),
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: revealDuration(0.6),
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="openings" ref={containerRef} className="py-12 sm:py-16 md:py-24 bg-[#F8FAFC] dark:bg-[#050505] transition-colors">
      <div className="container-custom px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <span className="inline-block text-xs font-heading font-bold uppercase tracking-[0.2em] text-[#2E5E99] dark:text-[#7BA4D0] mb-3">
            Current Opportunities
          </span>
          <ScrollWipeHeading className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-[#0D2440] dark:text-white tracking-tight">
            Open Positions
          </ScrollWipeHeading>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {jobs.map((job) => (
            <motion.div
              key={job.id}
              variants={itemVariants}
              className="group flex flex-col justify-between p-6 sm:p-7 rounded-2xl sm:rounded-3xl border border-[#7BA4D0]/25 dark:border-white/10 bg-white dark:bg-[#0B121D] shadow-sm hover:shadow-xl hover:border-[#2E5E99]/50 transition-all duration-300"
            >
              <div>
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#7BA4D0]/15 dark:border-white/10">
                  <div className="w-9 h-9 rounded-xl bg-[#0D2440] dark:bg-[#2E5E99] flex items-center justify-center text-white shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-heading font-bold text-[#0D2440] dark:text-white tracking-tight group-hover:text-[#2E5E99] dark:group-hover:text-[#7BA4D0] transition-colors">
                    {job.title}
                  </h3>
                </div>

                <dl className="space-y-2.5 text-xs sm:text-sm mb-5">
                  <div className="flex items-baseline gap-2">
                    <dt className="font-heading font-bold text-[#0D2440] dark:text-white shrink-0">
                      Post Date:
                    </dt>
                    <dd className="text-[#0D2440]/80 dark:text-silver/85">
                      {job.postDate}
                    </dd>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <dt className="font-heading font-bold text-[#0D2440] dark:text-white shrink-0">
                      Qualification:
                    </dt>
                    <dd className="text-[#0D2440]/80 dark:text-silver/85">
                      {job.qualification}
                    </dd>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <dt className="font-heading font-bold text-[#0D2440] dark:text-white shrink-0">
                      Experience:
                    </dt>
                    <dd className="text-[#0D2440]/80 dark:text-silver/85">
                      {job.experience}
                    </dd>
                  </div>
                </dl>

                <p className="text-xs sm:text-sm text-[#0D2440]/75 dark:text-silver/80 leading-relaxed mb-6">
                  <span className="font-heading font-bold text-[#0D2440] dark:text-white mr-1.5">
                    Description:
                  </span>
                  {job.description}
                </p>
              </div>

              {/* Apply Now Button */}
              <div className="pt-4 border-t border-[#7BA4D0]/15 dark:border-white/10 flex justify-end">
                <a
                  href={`mailto:careers@jpantubular.com?subject=${encodeURIComponent(`Application for ${job.title}`)}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-[#0D2440] hover:bg-[#2E5E99] text-white text-xs sm:text-sm font-heading font-semibold transition-all duration-300"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
