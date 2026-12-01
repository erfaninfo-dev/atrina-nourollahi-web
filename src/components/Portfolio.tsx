"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ExternalLink, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { PortfolioItem } from "@/locales/types";

type CategoryFilter = "all" | "ecommerce" | "corporate" | "landing" | "personal";

export function Portfolio() {
  const { dict, setSelectedService } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const filters: { key: CategoryFilter; label: string }[] = [
    { key: "all", label: dict.portfolio.filters.all },
    { key: "ecommerce", label: dict.portfolio.filters.ecommerce },
    { key: "corporate", label: dict.portfolio.filters.corporate },
    { key: "landing", label: dict.portfolio.filters.landing },
    { key: "personal", label: dict.portfolio.filters.personal },
  ];

  const filteredItems =
    activeFilter === "all"
      ? dict.portfolio.items
      : dict.portfolio.items.filter((item) => item.category === activeFilter);

  const handleOrderSimilar = (item: PortfolioItem) => {
    setSelectedService(item.category);
    setSelectedProject(null);
    const el = document.getElementById("contact");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="portfolio" className="relative bg-white py-20 sm:py-28 dark:bg-[#0e0c16]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header + Filter Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-violet-700 dark:bg-violet-400" />
              <span className="text-xs font-semibold text-violet-700 sm:text-sm dark:text-violet-300">
                {dict.portfolio.eyebrow}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-4xl dark:text-white">
              {dict.portfolio.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
              {dict.portfolio.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => {
              const active = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setActiveFilter(f.key)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "bg-violet-700 text-white dark:bg-violet-600"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700 dark:border-violet-900/60 dark:bg-[#161224] dark:text-slate-300"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Editorial Case-Study Grid */}
        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProject(item)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200/80 bg-[#faf9fc] transition-colors duration-200 hover:border-violet-400 dark:border-violet-900/50 dark:bg-[#151123] dark:hover:border-violet-600"
              >
                {/* Minimal Editorial Banner */}
                <div className="relative flex h-44 flex-col justify-between border-b border-slate-200/70 bg-gradient-to-br from-violet-50 via-white to-purple-50/70 p-6 dark:border-violet-900/50 dark:from-violet-950/50 dark:via-[#171226] dark:to-purple-950/30">
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-violet-700 border border-violet-100 dark:border-violet-800/60 dark:bg-[#1b1530] dark:text-violet-300">
                      {item.categoryLabel}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {item.year}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <span className="text-4xl font-black tracking-tight text-violet-200 transition-colors group-hover:text-violet-300 dark:text-violet-900/70">
                      0{idx + 1}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {item.metrics.map((m, i) => (
                        <div
                          key={i}
                          className="rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 text-xs dark:border-violet-900/60 dark:bg-[#1b1530]"
                        >
                          <span className="font-bold text-violet-700 dark:text-violet-300">
                            {m.value}
                          </span>{" "}
                          <span className="text-slate-500 dark:text-slate-400">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="bg-white p-6 sm:p-7 dark:bg-[#161224]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        {item.client}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-slate-950 transition-colors group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-300">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                        {item.shortDesc}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors group-hover:border-violet-700 group-hover:bg-violet-700 group-hover:text-white dark:border-violet-900/70 dark:text-slate-300">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-violet-950/60 dark:text-violet-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-violet-900/70 dark:bg-[#161224]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={dict.portfolio.modal.close}
                className="absolute top-5 end-5 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-violet-800 dark:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="text-xs font-semibold text-violet-700 dark:text-violet-300">
                {selectedProject.categoryLabel}
              </span>

              <h3 className="mt-2 text-2xl font-extrabold text-slate-950 dark:text-white">
                {selectedProject.title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-6 text-xs text-slate-500 dark:text-slate-400">
                <div>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {dict.portfolio.modal.client}:{" "}
                  </span>
                  {selectedProject.client}
                </div>
                <div>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {dict.portfolio.modal.year}:{" "}
                  </span>
                  {selectedProject.year}
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {dict.portfolio.modal.overview}
                </h4>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {selectedProject.fullDesc}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {dict.portfolio.modal.keyFeatures}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((h, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-violet-700 dark:text-violet-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {dict.portfolio.modal.techStack}
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700 dark:bg-violet-950/60 dark:text-violet-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6 dark:border-violet-900/60">
                <button
                  type="button"
                  onClick={() => handleOrderSimilar(selectedProject)}
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-800"
                >
                  <span>{dict.portfolio.modal.orderSimilar}</span>
                  <ExternalLink className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-violet-800 dark:text-slate-200"
                >
                  {dict.portfolio.modal.close}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
