"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function About() {
  const { dict, dir } = useLanguage();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section
      id="about"
      className="relative border-y border-slate-100 bg-white py-20 sm:py-28 dark:border-violet-950/60 dark:bg-[#0e0c16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Clean Studio Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-slate-200/90 bg-[#faf9fc] p-2.5 lg:max-w-lg dark:border-violet-900/60 dark:bg-[#151123]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/atrina-studio.jpg"
                  alt={dict.brand.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-3 pb-1 text-xs">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {dict.about.badgeTitle}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {dict.about.badgeSubtitle}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Story & Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-violet-700 dark:bg-violet-400" />
              <span className="text-xs font-semibold text-violet-700 sm:text-sm dark:text-violet-300">
                {dict.about.eyebrow}
              </span>
            </div>

            <h2 className="mt-3 text-2xl font-extrabold leading-snug text-slate-950 sm:text-4xl dark:text-white">
              {dict.about.title}
            </h2>

            <p className="mt-5 text-base font-medium leading-8 text-slate-800 dark:text-slate-100">
              {dict.about.lead}
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
              {dict.about.body}
            </p>

            <blockquote className="mt-6 border-s-2 border-violet-700 ps-4 text-sm font-semibold leading-7 text-slate-800 dark:border-violet-400 dark:text-violet-100">
              «{dict.about.quote}»
            </blockquote>

            <ul className="mt-6 space-y-2.5">
              {dict.about.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                >
                  <Check className="mt-1 h-4 w-4 shrink-0 text-violet-700 dark:text-violet-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-violet-700 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500"
              >
                <span>{dict.about.cta}</span>
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
