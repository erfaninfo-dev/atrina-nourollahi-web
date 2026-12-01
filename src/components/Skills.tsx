"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Cpu, Layers, UserCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Skills() {
  const { dict } = useLanguage();

  return (
    <section
      id="skills"
      className="relative border-y border-slate-100 bg-white py-10 sm:py-12 dark:border-violet-950/60 dark:bg-[#0e0c16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-6 bg-violet-700 dark:bg-violet-400" />
            <span className="text-xs font-semibold text-violet-700 sm:text-sm dark:text-violet-300">
              {dict.skills.eyebrow}
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-4xl dark:text-white">
            {dict.skills.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            {dict.skills.subtitle}
          </p>
        </div>

        {/* 3 Specialized Skill Columns */}
        <div className="mt-8 grid gap-5 sm:mt-10 lg:grid-cols-3">
          {dict.skills.groups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="rounded-2xl border border-slate-200/80 bg-[#faf9fc] p-6 dark:border-violet-900/50 dark:bg-[#161224]"
            >
              <div className="flex items-center gap-2.5 border-b border-slate-200/70 pb-4 dark:border-violet-900/50">
                <Layers className="h-4 w-4 text-violet-700 dark:text-violet-400" />
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  {group.title}
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-violet-700 dark:text-violet-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Software + Personal Strengths Row */}
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-violet-900/50 dark:bg-[#161224]">
            <div className="flex items-center gap-2.5">
              <Cpu className="h-4 w-4 text-violet-700 dark:text-violet-400" />
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                {dict.skills.softwareTitle}
              </h3>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {dict.skills.software.map((sw) => (
                <span
                  key={sw}
                  className="rounded-lg border border-violet-200/80 bg-violet-50/70 px-3.5 py-1.5 text-xs font-semibold text-violet-800 dark:border-violet-800/70 dark:bg-violet-950/60 dark:text-violet-200"
                >
                  {sw}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-violet-900/50 dark:bg-[#161224]">
            <div className="flex items-center gap-2.5">
              <UserCheck className="h-4 w-4 text-violet-700 dark:text-violet-400" />
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                {dict.skills.softSkillsTitle}
              </h3>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {dict.skills.softSkills.map((sk) => (
                <span
                  key={sk}
                  className="rounded-lg border border-slate-200 bg-[#faf9fc] px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:border-violet-900/60 dark:bg-[#1b162d] dark:text-slate-200"
                >
                  {sk}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
