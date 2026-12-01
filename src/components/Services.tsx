"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Check,
  Gauge,
  Layers,
  LayoutTemplate,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { ServiceItem } from "@/locales/types";

const iconMap: Record<ServiceItem["icon"], React.ComponentType<{ className?: string }>> = {
  building: Building2,
  shopping: ShoppingBag,
  sparkles: LayoutTemplate,
  user: UserRound,
  layers: Layers,
  gauge: Gauge,
};

export function Services() {
  const { dict, setSelectedService } = useLanguage();

  return (
    <section
      id="services"
      className="relative bg-[#faf9fc] py-10 sm:py-12 dark:bg-[#120f1d]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Asymmetric Header */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-violet-700 dark:bg-violet-400" />
              <span className="text-xs font-semibold text-violet-700 sm:text-sm dark:text-violet-300">
                {dict.services.eyebrow}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold leading-snug text-slate-950 sm:text-4xl dark:text-white">
              {dict.services.title}
            </h2>
          </div>
          <p className="text-sm leading-7 text-slate-600 sm:text-base lg:col-span-5 dark:text-slate-300">
            {dict.services.subtitle}
          </p>
        </div>

        {/* Clean Architectural Services Grid */}
        <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {dict.services.items.map((service, index) => {
            const Icon = iconMap[service.icon];
            const num = String(index + 1).padStart(2, "0");
            return (
              <motion.a
                key={service.id}
                href="#contact"
                onClick={() => setSelectedService(service.id)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 transition-colors duration-200 hover:border-violet-400 dark:border-violet-900/50 dark:bg-[#161224] dark:hover:border-violet-600"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700 transition-colors group-hover:bg-violet-700 group-hover:text-white dark:bg-violet-950/70 dark:text-violet-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                      <span>{num}</span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition-colors group-hover:text-violet-700 dark:group-hover:text-violet-300" />
                    </div>
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-950 transition-colors group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-300">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-slate-100 pt-5 dark:border-violet-900/50">
                  {service.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
