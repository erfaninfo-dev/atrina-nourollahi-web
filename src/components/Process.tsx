"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export function Process() {
  const { dict } = useLanguage();

  return (
    <section id="process" className="relative py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-6 bg-violet-700 dark:bg-violet-400" />
            <span className="text-xs font-semibold text-violet-700 sm:text-sm dark:text-violet-300">
              {dict.process.eyebrow}
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-4xl dark:text-white">
            {dict.process.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            {dict.process.subtitle}
          </p>
        </div>

        <div className="relative mt-8 grid gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Connecting Line (Desktop) */}
          <div className="pointer-events-none absolute inset-x-10 top-10 hidden h-px bg-gradient-to-r from-transparent via-violet-200 to-transparent lg:block dark:via-violet-800" />

          {dict.process.steps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative flex flex-col rounded-3xl border border-violet-100 bg-white p-6 shadow-[0_10px_30px_rgba(124,58,237,0.04)] transition-all hover:border-violet-300 dark:border-violet-900/50 dark:bg-[#140f26]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-sm font-extrabold text-white shadow-md shadow-violet-600/25">
                  {item.step}
                </span>
                <span className="rounded-full bg-violet-50 px-3 py-1 text-[11px] font-semibold text-violet-700 dark:bg-violet-950/70 dark:text-violet-300">
                  {item.duration}
                </span>
              </div>

              <h3 className="mt-6 text-base font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
