"use client";

import React from "react";
import Image from "next/image";
import { Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { dict, locale, toggleLocale } = useLanguage();

  const quickLinks = [
    { href: "#home", label: dict.nav.home },
    { href: "#services", label: dict.nav.services },
    { href: "#about", label: dict.nav.about },
    { href: "#gallery", label: locale === "fa" ? "گالری" : "Gallery" },
    { href: "#experience", label: dict.nav.experience },
    { href: "#skills", label: dict.nav.skills },
    { href: "#contact", label: dict.nav.contact },
  ];

  return (
    <footer className="border-t border-violet-100 bg-[#faf9fe] pt-12 pb-8 dark:border-violet-900/50 dark:bg-[#0d0919]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-violet-500/30 shadow-md shadow-violet-500/15">
                <Image
                  src="/images/atrina-avatar.jpg?v=3"
                  alt={dict.brand.name}
                  fill
                  sizes="40px"
                  className="object-cover object-[58%_26%]"
                />
              </span>
              <div>
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  {dict.brand.name}
                </p>
                <p className="text-xs font-medium text-violet-600 dark:text-violet-300">
                  {dict.brand.role}
                </p>
              </div>
            </a>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {dict.footer.summary}
            </p>

            <button
              type="button"
              onClick={toggleLocale}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-400 hover:text-violet-700 dark:border-violet-800/70 dark:bg-[#16102b] dark:text-violet-200"
            >
              <Globe className="h-3.5 w-3.5 text-violet-600 dark:text-violet-300" />
              <span>{locale === "fa" ? "Switch to English" : "تغییر زبان به فارسی"}</span>
            </button>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              {dict.footer.quickLinksTitle}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-600 transition-colors hover:text-violet-700 dark:text-slate-400 dark:hover:text-violet-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              {dict.footer.servicesTitle}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {dict.services.items.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-slate-600 transition-colors hover:text-violet-700 dark:text-slate-400 dark:hover:text-violet-300"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-violet-100 pt-7 text-xs text-slate-500 sm:flex-row dark:border-violet-900/50 dark:text-slate-400">
          <p>{dict.footer.rights}</p>
          <p>{dict.footer.craftedWith}</p>
        </div>
      </div>
    </footer>
  );
}
