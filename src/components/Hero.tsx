"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Hero() {
  const { dict, dir } = useLanguage();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section
      id="home"
      className="relative border-b border-slate-100 bg-white pt-24 pb-10 sm:pt-28 sm:pb-12 dark:border-violet-950/60 dark:bg-[#0e0c16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="order-2 lg:order-1 lg:col-span-7"
          >
            {/* Minimal Eyebrow */}
            <div className="mb-4 flex items-center gap-3 sm:mb-6">
              <span className="h-[2px] w-7 bg-violet-700 dark:bg-violet-400" />
              <span className="text-xs font-semibold tracking-wide text-violet-700 sm:text-sm dark:text-violet-300">
                {dict.hero.badge}
              </span>
            </div>

            <h1 className="text-2xl leading-[1.45] font-extrabold tracking-tight text-slate-950 sm:text-4xl sm:leading-[1.3] lg:text-[3.25rem] lg:leading-[1.25] dark:text-white">
              {dict.hero.titleLine1}{" "}
              <span className="text-violet-700 dark:text-violet-400">
                {dict.hero.titleHighlight}
              </span>{" "}
              {dict.hero.titleLine2}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:mt-6 sm:text-[17px] sm:leading-8 dark:text-slate-300">
              {dict.hero.subtitle}
            </p>

            {/* Clean Architectural CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-violet-700 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-violet-800 sm:text-base dark:bg-violet-600 dark:hover:bg-violet-500"
              >
                <span>{dict.hero.primaryCta}</span>
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </a>

              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-violet-300 hover:text-violet-700 sm:text-base dark:border-violet-900/70 dark:bg-transparent dark:text-slate-200 dark:hover:border-violet-600 dark:hover:text-violet-300"
              >
                <span>{dict.hero.secondaryCta}</span>
              </a>
            </div>

            <p className="mt-7 flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{dict.hero.availability}</span>
            </p>
          </motion.div>

          {/* Clean Gallery Frame Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="order-1 lg:order-2 lg:col-span-5"
          >
            <div className="mx-auto max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-[#faf9fc] p-2.5 dark:border-violet-900/60 dark:bg-[#151123]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-violet-50/50 dark:bg-violet-950/30">
                  <Image
                    src="/images/hadis-studio.jpg"
                    alt={dict.brand.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                </div>

                {/* Tasteful Minimal Caption Below Photo */}
                <div className="flex items-center justify-between gap-3 px-2 pt-3.5 pb-1.5">
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {dict.brand.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {dict.hero.mockupSubtitle}
                    </p>
                  </div>
                  <span className="rounded-lg bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700 dark:bg-violet-950/80 dark:text-violet-300">
                    {dict.hero.mockupBadge}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Minimal Hairline Metrics Row */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200/80 pt-8 sm:mt-12 sm:grid-cols-4 dark:border-violet-900/50">
          {dict.hero.metrics.map((metric, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-2xl font-extrabold text-slate-950 sm:text-3xl dark:text-white">
                {metric.value}
              </span>
              <span className="mt-1.5 text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
