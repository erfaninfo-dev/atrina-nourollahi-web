"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, GraduationCap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function About() {
  const { dict, dir } = useLanguage();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section
      id="about"
      className="relative border-y border-slate-100 bg-white py-10 sm:py-12 dark:border-violet-950/60 dark:bg-[#0e0c16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Clean Studio Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-slate-200/90 bg-[#faf9fc] p-2.5 lg:max-w-lg dark:border-violet-900/60 dark:bg-[#151123]">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white">
                <Image
                  src="/images/hadis-about.jpg"
                  alt={dict.brand.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center"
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

          {/* Professional Summary & Education */}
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

            <p className="mt-4 text-base font-semibold leading-8 text-slate-800 dark:text-slate-100">
              {dict.about.lead}
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
              {dict.about.body}
            </p>

            {/* Education & Certifications */}
            <div className="mt-6 rounded-2xl border border-slate-200/80 bg-[#faf9fc] p-5 dark:border-violet-900/50 dark:bg-[#161224]">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-950 dark:text-white">
                <GraduationCap className="h-4 w-4 text-violet-700 dark:text-violet-400" />
                <span>{dict.about.educationTitle}</span>
              </div>
              <ul className="mt-3 space-y-2">
                {dict.about.education.map((edu, idx) => (
                  <li
                    key={idx}
                    className="flex flex-wrap items-center gap-1.5 text-sm text-slate-700 dark:text-slate-200"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-600 dark:bg-violet-400" />
                    <span className="font-semibold">{edu.degree}</span>
                    {edu.institution && (
                      <span className="text-slate-500 dark:text-slate-400">
                        — {edu.institution}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7">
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
