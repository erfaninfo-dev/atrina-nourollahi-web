"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Experience() {
  const { dict } = useLanguage();

  return (
    <section
      id="experience"
      className="relative bg-[#faf9fc] py-10 sm:py-12 dark:bg-[#120f1d]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-6 bg-violet-700 dark:bg-violet-400" />
            <span className="text-xs font-semibold text-violet-700 sm:text-sm dark:text-violet-300">
              {dict.experience.eyebrow}
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-4xl dark:text-white">
            {dict.experience.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            {dict.experience.subtitle}
          </p>
        </div>

        <div className="mt-8 space-y-5 sm:mt-10">
          {dict.experience.items.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 transition-colors hover:border-violet-300 sm:p-7 dark:border-violet-900/50 dark:bg-[#161224] dark:hover:border-violet-700"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-start dark:border-violet-900/50">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-slate-950 sm:text-lg dark:text-white">
                        {item.company}
                      </h3>
                      {item.current && (
                        <span className="rounded-md bg-violet-100 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                          {dict.experience.currentBadge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-semibold text-violet-700 dark:text-violet-300">
                      {item.role}
                    </p>
                    {item.sector && (
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {dict.experience.sectorLabel}: {item.sector}
                      </p>
                    )}
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center self-start rounded-lg border border-slate-200 bg-[#faf9fc] px-3 py-1 text-xs font-semibold text-slate-600 dark:border-violet-900/60 dark:bg-[#1b162d] dark:text-slate-300">
                  {item.period}
                </span>
              </div>

              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {item.highlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-violet-700 dark:text-violet-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
