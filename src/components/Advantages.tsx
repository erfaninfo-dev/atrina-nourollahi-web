"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  SearchCheck,
  ShieldCheck,
  Smartphone,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { AdvantageItem } from "@/locales/types";

const iconMap: Record<AdvantageItem["icon"], React.ComponentType<{ className?: string }>> = {
  smartphone: Smartphone,
  zap: Zap,
  search: SearchCheck,
  palette: Palette,
  code: Code2,
  shield: ShieldCheck,
};

export function Advantages() {
  const { dict } = useLanguage();

  return (
    <section className="relative py-10 sm:py-12 bg-[#faf9fe] dark:bg-[#0e0a1c]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-6 bg-violet-700 dark:bg-violet-400" />
            <span className="text-xs font-semibold text-violet-700 sm:text-sm dark:text-violet-300">
              {dict.advantages.eyebrow}
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-4xl dark:text-white">
            {dict.advantages.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            {dict.advantages.subtitle}
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {dict.advantages.items.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-3xl border border-violet-100/90 bg-white p-6 transition-all duration-300 hover:border-violet-300 hover:shadow-[0_14px_40px_rgba(124,58,237,0.08)] dark:border-violet-900/50 dark:bg-[#140f26] dark:hover:border-violet-700"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-50 text-violet-600 dark:bg-violet-950/80 dark:text-violet-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
