"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Pricing() {
  const { dict, setSelectedService } = useLanguage();

  const handleSelectPackage = (serviceValue: string) => {
    setSelectedService(serviceValue);
    const el = document.getElementById("contact");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="pricing"
      className="relative py-20 sm:py-28 bg-[#faf9fe] dark:bg-[#0e0a1c]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-6 bg-violet-700 dark:bg-violet-400" />
            <span className="text-xs font-semibold text-violet-700 sm:text-sm dark:text-violet-300">
              {dict.pricing.eyebrow}
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-4xl dark:text-white">
            {dict.pricing.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            {dict.pricing.subtitle}
          </p>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3 lg:items-stretch">
          {dict.pricing.tiers.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`relative flex flex-col justify-between rounded-3xl p-7 sm:p-8 transition-all duration-300 ${
                tier.popular
                  ? "border-2 border-violet-500 bg-white shadow-[0_24px_65px_rgba(124,58,237,0.16)] dark:bg-[#17112c]"
                  : "border border-violet-100 bg-white hover:border-violet-300 hover:shadow-[0_16px_45px_rgba(124,58,237,0.08)] dark:border-violet-900/50 dark:bg-[#140f26]"
              }`}
            >
              {tier.popular && tier.badge && (
                <div className="absolute -top-3 start-7">
                  <span className="inline-flex items-center rounded-md bg-violet-700 px-3 py-1 text-[11px] font-semibold text-white">
                    {tier.badge}
                  </span>
                </div>
              )}

              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {tier.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
                  {tier.subtitle}
                </p>

                <div className="mt-6 flex items-baseline gap-2 border-b border-violet-100 pb-6 dark:border-violet-900/60">
                  <span className="text-3xl font-extrabold tracking-tight text-violet-700 dark:text-violet-300">
                    {tier.price}
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {tier.unit}
                  </span>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {tier.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelectPackage(tier.serviceValue)}
                className={`mt-8 w-full rounded-full py-3.5 text-sm font-semibold transition-all ${
                  tier.popular
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-600/25 hover:bg-violet-700"
                    : "border border-violet-200 bg-violet-50/70 text-violet-700 hover:bg-violet-600 hover:text-white dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200 dark:hover:bg-violet-600 dark:hover:text-white"
                }`}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">
          {dict.pricing.note}
        </p>
      </div>
    </section>
  );
}
