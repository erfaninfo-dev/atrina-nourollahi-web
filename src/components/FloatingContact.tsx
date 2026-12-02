"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone, Send, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function FloatingContact() {
  const { locale } = useLanguage();
  const [open, setOpen] = useState(false);

  const labels =
    locale === "fa"
      ? {
          heading: "راه‌های ارتباط سریع",
          button: "ارتباط",
          aria: "ارتباط با ما",
          whatsapp: "واتساپ",
          telegram: "تلگرام",
          phone: "تماس تلفنی",
        }
      : locale === "ku"
        ? {
            heading: "پەیوەندی خێرا",
            button: "پەیوەندی",
            aria: "پەیوەندیمان پێوە بکە",
            whatsapp: "واتساپ",
            telegram: "تێلێگرام",
            phone: "پەیوەندی تەلەفۆنی",
          }
        : {
            heading: "Quick Contact",
            button: "Contact",
            aria: "Contact",
            whatsapp: "WhatsApp",
            telegram: "Telegram",
            phone: "Phone Call",
          };

  const actions = [
    {
      id: "whatsapp",
      label: labels.whatsapp,
      sub: "+98 937 382 2186",
      href: "https://wa.me/989373822186",
      icon: MessageCircle,
      external: true,
    },
    {
      id: "telegram",
      label: labels.telegram,
      sub: "+98 937 382 2186",
      href: "https://t.me/+989373822186",
      icon: Send,
      external: true,
    },
    {
      id: "phone",
      label: labels.phone,
      sub: "+98 937 382 2186",
      href: "tel:+989373822186",
      icon: Phone,
      external: false,
    },
  ];

  return (
    <div className="fixed bottom-5 end-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:end-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10 dark:border-violet-900/70 dark:bg-[#161224]"
          >
            <div className="px-3 py-2 text-xs font-bold text-slate-500 dark:text-slate-400">
              {labels.heading}
            </div>
            <div className="flex flex-col gap-1">
              {actions.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-violet-50 dark:hover:bg-violet-950/60"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100/80 text-violet-700 transition-colors group-hover:bg-violet-700 group-hover:text-white dark:bg-violet-950 dark:text-violet-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        {item.label}
                      </p>
                      <p
                        dir="ltr"
                        className="truncate text-[11px] text-slate-500 dark:text-slate-400"
                      >
                        {item.sub}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={labels.aria}
        className="inline-flex items-center gap-2.5 rounded-full bg-violet-700 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/20 transition-all hover:bg-violet-800 focus:outline-none dark:bg-violet-600 dark:hover:bg-violet-500"
      >
        {open ? (
          <X className="h-4 w-4" />
        ) : (
          <MessageCircle className="h-4 w-4" />
        )}
        <span>{labels.button}</span>
      </button>
    </div>
  );
}
