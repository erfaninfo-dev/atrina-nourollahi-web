"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Film, Instagram, Play, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/locales/types";

type MediaType = "video" | "image";
type CategoryKey = "all" | "video" | "studio" | "events";

interface GalleryItem {
  id: string;
  type: MediaType;
  category: Exclude<CategoryKey, "all">;
  src: string;
  poster?: string;
  title: Record<Locale, string>;
  tag: Record<Locale, string>;
}

const galleryItems: GalleryItem[] = [
  {
    id: "showreel",
    type: "video",
    category: "video",
    src: "/gallery/00-showreel.mp4",
    poster: "/gallery/00-showreel-poster.jpg",
    title: {
      fa: "نمونه ویدئو و پشت‌صحنه اجرا",
      ku: "نموونە ڤیدیۆ و پشت‌سەحنەی پێشکەشکردن",
      en: "Video Reel & Behind the Scenes",
    },
    tag: { fa: "ویدئو", ku: "ڤیدیۆ", en: "Video" },
  },
  {
    id: "sunrobot",
    type: "image",
    category: "studio",
    src: "/gallery/01-sunrobot-video.jpg",
    title: {
      fa: "تولید محتوای رباتیک صنعتی — سان ربات",
      ku: "دروستکردنی ناوەڕۆکی ڕۆبۆتیکی پیشەسازی — سان ڕۆبۆت",
      en: "Industrial Robotics Content — San Robot",
    },
    tag: { fa: "رباتیک و صنعت", ku: "ڕۆبۆتیک و پیشەسازی", en: "Robotics & Industry" },
  },
  {
    id: "studio-filming",
    type: "image",
    category: "studio",
    src: "/gallery/02-studio-filming.jpg",
    title: {
      fa: "پشت‌صحنه تصویربرداری و تولید ویدئو در استودیو",
      ku: "پشت‌سەحنەی وێنەگرتن و بەرهەمهێنانی ڤیدیۆ لە ستۆدیۆ",
      en: "Behind the Scenes — Studio Video Production",
    },
    tag: { fa: "تصویربرداری", ku: "وێنەگرتن", en: "Filming" },
  },
  {
    id: "voice-studio",
    type: "image",
    category: "studio",
    src: "/gallery/03-voice-studio.jpg",
    title: {
      fa: "ضبط صدا و نریشن تبلیغاتی در استودیو",
      ku: "تۆمارکردنی دەنگ و نەرەیشنی ڕیکلامی لە ستۆدیۆ",
      en: "Voiceover & Audio Recording Session",
    },
    tag: { fa: "استودیو صدا", ku: "ستۆدیۆی دەنگ", en: "Audio Studio" },
  },
  {
    id: "presentation",
    type: "image",
    category: "studio",
    src: "/gallery/04-presentation.jpg",
    title: {
      fa: "اجرا و تولید محتوای معرفی خدمات",
      ku: "پێشکەشکردن و دروستکردنی ناوەڕۆکی ناساندنی خزمەتگوزاری",
      en: "On-Camera Brand Presentation",
    },
    tag: { fa: "اجرا و محتوا", ku: "پێشکەشکردن", en: "Presentation" },
  },
  {
    id: "accounting-seminar",
    type: "image",
    category: "events",
    src: "/gallery/05-accounting-seminar.jpg",
    title: {
      fa: "همایش حسابدار آینده — خانه حسابداری",
      ku: "کۆنفرانسی ژمێریاری داهاتوو — ماڵی ژمێریاری",
      en: "Accountant of the Future Seminar",
    },
    tag: { fa: "همایش و رویداد", ku: "کۆنفرانس و بۆنە", en: "Event" },
  },
  {
    id: "exhibition",
    type: "image",
    category: "events",
    src: "/gallery/06-exhibition.jpg",
    title: {
      fa: "پوشش رسانه‌ای در نمایشگاه تخصصی",
      ku: "ڕووماڵکردنی میدیایی لە پێشانگای تایبەت",
      en: "Exhibition Media Coverage",
    },
    tag: { fa: "نمایشگاه", ku: "پێشانگا", en: "Exhibition" },
  },
  {
    id: "office-studio",
    type: "image",
    category: "studio",
    src: "/gallery/07-office-studio.jpg",
    title: {
      fa: "همکاری رسانه‌ای با مجموعه‌های تخصصی",
      ku: "هاوکاری میدیایی لەگەڵ کۆمپانیا و براندەکان",
      en: "Media Collaboration with Brand Studios",
    },
    tag: { fa: "همکاری برند", ku: "هاوکاری براند", en: "Brand Work" },
  },
  {
    id: "accounting-firm",
    type: "image",
    category: "studio",
    src: "/gallery/08-accounting-firm.jpg",
    title: {
      fa: "تولید محتوای تخصصی حوزه مالی و حسابداری",
      ku: "دروستکردنی ناوەڕۆکی پسپۆڕانەی بواری دارایی و ژمێریاری",
      en: "Finance & Accounting Content Production",
    },
    tag: { fa: "مالی و حسابداری", ku: "دارایی و ژمێریاری", en: "Finance" },
  },
  {
    id: "video-host",
    type: "image",
    category: "studio",
    src: "/gallery/09-video-host.jpg",
    title: {
      fa: "آماده‌سازی ضبط ویدئوی تبلیغاتی",
      ku: "ئامادەکاری بۆ تۆمارکردنی ڤیدیۆی ڕیکلامی",
      en: "Preparing for Commercial Shoot",
    },
    tag: { fa: "تولید ویدئو", ku: "بەرهەمهێنانی ڤیدیۆ", en: "Video Shoot" },
  },
  {
    id: "presenter",
    type: "image",
    category: "studio",
    src: "/gallery/10-presenter.jpg",
    title: {
      fa: "ضبط محتوای تصویری با تجهیزات حرفه‌ای",
      ku: "تۆمارکردنی ناوەڕۆکی بینراو بە کەرەستەی پیشەیی",
      en: "Recording with Professional Audio Gear",
    },
    tag: { fa: "تولید محتوا", ku: "دروستکردنی ناوەڕۆک", en: "Content" },
  },
  {
    id: "conference-hall",
    type: "image",
    category: "events",
    src: "/gallery/11-conference-hall.jpg",
    title: {
      fa: "حضور در رویدادها و سمینارهای تخصصی",
      ku: "بەشداریکردن لە بۆنە و سمینارە پسپۆڕییەکاندا",
      en: "Industry Seminars & Conferences",
    },
    tag: { fa: "رویداد", ku: "بۆنە", en: "Conference" },
  },
  {
    id: "seminar-audience",
    type: "image",
    category: "events",
    src: "/gallery/12-seminar-audience.jpg",
    title: {
      fa: "مشارکت و پوشش همایش‌های تخصصی",
      ku: "بەشداریکردن و ڕووماڵکردنی سمینارەکان",
      en: "Seminar Participation & Coverage",
    },
    tag: { fa: "سمینار", ku: "سمینار", en: "Seminar" },
  },
  {
    id: "seminar-badge",
    type: "image",
    category: "events",
    src: "/gallery/13-seminar-badge.jpg",
    title: {
      fa: "سمینار تخصصی حسابدار آینده",
      ku: "سمیناری تایبەتی ژمێریاری داهاتوو",
      en: "Accountant of the Future Conference",
    },
    tag: { fa: "سمینار", ku: "سمینار", en: "Seminar" },
  },
];

const uiCopy: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    prev: string;
    next: string;
    tabs: { all: string; video: string; studio: string; events: string };
  }
> = {
  fa: {
    eyebrow: "گالری و نمونه‌کارها",
    title: "تصاویر پشت‌صحنه، رویدادها و نمونه ویدئو",
    subtitle: "روی هر تصویر یا ویدئو کلیک کنید تا در ابعاد کامل نمایش داده شود.",
    prev: "قبلی",
    next: "بعدی",
    tabs: {
      all: "همه",
      video: "ویدئو",
      studio: "تولید محتوا و استودیو",
      events: "رویدادها و همایش‌ها",
    },
  },
  ku: {
    eyebrow: "گالەری و نموونەکارەکان",
    title: "وێنەکانی پشت‌سەحنە، بۆنەکان و نموونە ڤیدیۆ",
    subtitle: "کرتە لەسەر هەر وێنە یان ڤیدیۆیەک بکە بۆ بینین بە قەبارەی تەواو.",
    prev: "پێشوو",
    next: "دواتر",
    tabs: {
      all: "هەمووی",
      video: "ڤیدیۆ",
      studio: "ناوەڕۆک و ستۆدیۆ",
      events: "بۆنە و کۆنفرانسەکان",
    },
  },
  en: {
    eyebrow: "Gallery & Portfolio",
    title: "Behind the Scenes, Events & Video Reel",
    subtitle: "Click any photo or video to view it in full screen.",
    prev: "Previous",
    next: "Next",
    tabs: {
      all: "All",
      video: "Video",
      studio: "Studio & Content",
      events: "Events & Seminars",
    },
  },
};

export function GallerySlider() {
  const { locale, dir } = useLanguage();
  const copy = uiCopy[locale];
  const trackRef = useRef<HTMLDivElement>(null);

  const [filter, setFilter] = useState<CategoryKey>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.8, 360);
    const sign =
      dir === "rtl"
        ? direction === "next"
          ? -1
          : 1
        : direction === "next"
          ? 1
          : -1;
    el.scrollBy({ left: sign * step, behavior: "smooth" });
  };

  const openItem = activeIndex !== null ? filtered[activeIndex] : null;

  const stepModal = (delta: number) => {
    if (activeIndex === null) return;
    const next = (activeIndex + delta + filtered.length) % filtered.length;
    setActiveIndex(next);
  };

  const tabs: { key: CategoryKey; label: string }[] = [
    { key: "all", label: copy.tabs.all },
    { key: "video", label: copy.tabs.video },
    { key: "studio", label: copy.tabs.studio },
    { key: "events", label: copy.tabs.events },
  ];

  return (
    <section
      id="gallery"
      className="relative border-b border-slate-100 bg-white py-10 sm:py-12 dark:border-violet-950/60 dark:bg-[#0e0c16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-violet-700 dark:bg-violet-400" />
              <span className="text-xs font-semibold text-violet-700 sm:text-sm dark:text-violet-300">
                {copy.eyebrow}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-4xl dark:text-white">
              {copy.title}
            </h2>
            <p className="mt-2.5 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://www.instagram.com/sun_robot.ir/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50/70 px-3.5 py-2 text-xs font-semibold text-violet-700 transition-colors hover:bg-violet-700 hover:text-white dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span dir="ltr">@sun_robot.ir</span>
            </a>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollTrack("prev")}
                aria-label={copy.prev}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-violet-400 hover:text-violet-700 dark:border-violet-900/60 dark:bg-[#161224] dark:text-slate-200"
              >
                {dir === "rtl" ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <ChevronLeft className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => scrollTrack("next")}
                aria-label={copy.next}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-violet-400 hover:text-violet-700 dark:border-violet-900/60 dark:bg-[#161224] dark:text-slate-200"
              >
                {dir === "rtl" ? (
                  <ChevronLeft className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setFilter(tab.key);
                  setActiveIndex(null);
                  trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                }}
                className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-violet-700 text-white dark:bg-violet-600"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700 dark:border-violet-900/60 dark:bg-[#161224] dark:text-slate-300"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Horizontal Snap Slider */}
        <div
          ref={trackRef}
          className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:thin]"
        >
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative w-[260px] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200/80 bg-[#faf9fc] text-start transition-colors hover:border-violet-400 sm:w-[290px] dark:border-violet-900/60 dark:bg-[#161224] dark:hover:border-violet-600"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100 dark:bg-[#1b162d]">
                <Image
                  src={item.type === "video" ? item.poster || item.src : item.src}
                  alt={item.title[locale]}
                  fill
                  sizes="290px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* Top Tag */}
                <span className="absolute top-3 start-3 inline-flex items-center gap-1 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-violet-800 backdrop-blur-sm dark:bg-[#140f26]/90 dark:text-violet-200">
                  {item.type === "video" && <Film className="h-3 w-3" />}
                  {item.tag[locale]}
                </span>

                {/* Video Play Overlay */}
                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/25 transition-colors group-hover:bg-slate-950/35">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-700/95 text-white shadow-lg transition-transform group-hover:scale-105">
                      <Play className="h-6 w-6 fill-current ms-0.5" />
                    </span>
                  </div>
                )}
              </div>

              <div className="p-3.5">
                <p className="line-clamp-2 text-xs font-bold leading-6 text-slate-900 group-hover:text-violet-700 sm:text-sm dark:text-white dark:group-hover:text-violet-300">
                  {item.title[locale]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal (Photo & Video Player) */}
      <AnimatePresence>
        {openItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-violet-900/50 bg-[#120f1d] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">
                    {openItem.title[locale]}
                  </p>
                  <p className="text-[11px] text-violet-300">
                    {openItem.tag[locale]} • {(activeIndex ?? 0) + 1} / {filtered.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Media Viewport */}
              <div className="relative flex min-h-[320px] flex-1 items-center justify-center bg-black p-2 sm:p-4">
                {openItem.type === "video" ? (
                  <video
                    key={openItem.src}
                    src={openItem.src}
                    poster={openItem.poster}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[72vh] w-auto max-w-full rounded-xl"
                  />
                ) : (
                  <div className="relative h-[68vh] w-full">
                    <Image
                      src={openItem.src}
                      alt={openItem.title[locale]}
                      fill
                      sizes="(max-width: 768px) 95vw, 768px"
                      className="object-contain"
                    />
                  </div>
                )}

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepModal(-1)}
                      aria-label={copy.prev}
                      className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-violet-700"
                    >
                      {dir === "rtl" ? (
                        <ChevronRight className="h-5 w-5" />
                      ) : (
                        <ChevronLeft className="h-5 w-5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => stepModal(1)}
                      aria-label={copy.next}
                      className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-violet-700"
                    >
                      {dir === "rtl" ? (
                        <ChevronLeft className="h-5 w-5" />
                      ) : (
                        <ChevronRight className="h-5 w-5" />
                      )}
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
