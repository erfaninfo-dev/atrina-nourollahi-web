"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Film, Instagram, Play, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type MediaType = "video" | "image";
type CategoryKey = "all" | "video" | "studio" | "events";

interface GalleryItem {
  id: string;
  type: MediaType;
  category: Exclude<CategoryKey, "all">;
  src: string;
  poster?: string;
  titleFa: string;
  titleEn: string;
  tagFa: string;
  tagEn: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "showreel",
    type: "video",
    category: "video",
    src: "/gallery/00-showreel.mp4",
    poster: "/gallery/00-showreel-poster.jpg",
    titleFa: "نمونه ویدئو و پشت‌صحنه اجرا",
    titleEn: "Video Reel & Behind the Scenes",
    tagFa: "ویدئو",
    tagEn: "Video",
  },
  {
    id: "sunrobot",
    type: "image",
    category: "studio",
    src: "/gallery/01-sunrobot-video.jpg",
    titleFa: "تولید محتوای رباتیک صنعتی — سان ربات",
    titleEn: "Industrial Robotics Content — San Robot",
    tagFa: "رباتیک و صنعت",
    tagEn: "Robotics & Industry",
  },
  {
    id: "studio-filming",
    type: "image",
    category: "studio",
    src: "/gallery/02-studio-filming.jpg",
    titleFa: "پشت‌صحنه تصویربرداری و تولید ویدئو در استودیو",
    titleEn: "Behind the Scenes — Studio Video Production",
    tagFa: "تصویربرداری",
    tagEn: "Filming",
  },
  {
    id: "voice-studio",
    type: "image",
    category: "studio",
    src: "/gallery/03-voice-studio.jpg",
    titleFa: "ضبط صدا و نریشن تبلیغاتی در استودیو",
    titleEn: "Voiceover & Audio Recording Session",
    tagFa: "استودیو صدا",
    tagEn: "Audio Studio",
  },
  {
    id: "presentation",
    type: "image",
    category: "studio",
    src: "/gallery/04-presentation.jpg",
    titleFa: "اجرا و تولید محتوای معرفی خدمات",
    titleEn: "On-Camera Brand Presentation",
    tagFa: "اجرا و محتوا",
    tagEn: "Presentation",
  },
  {
    id: "accounting-seminar",
    type: "image",
    category: "events",
    src: "/gallery/05-accounting-seminar.jpg",
    titleFa: "همایش حسابدار آینده — خانه حسابداری",
    titleEn: "Accountant of the Future Seminar",
    tagFa: "همایش و رویداد",
    tagEn: "Event",
  },
  {
    id: "exhibition",
    type: "image",
    category: "events",
    src: "/gallery/06-exhibition.jpg",
    titleFa: "پوشش رسانه‌ای در نمایشگاه تخصصی",
    titleEn: "Exhibition Media Coverage",
    tagFa: "نمایشگاه",
    tagEn: "Exhibition",
  },
  {
    id: "office-studio",
    type: "image",
    category: "studio",
    src: "/gallery/07-office-studio.jpg",
    titleFa: "همکاری رسانه‌ای با مجموعه‌های تخصصی",
    titleEn: "Media Collaboration with Brand Studios",
    tagFa: "همکاری برند",
    tagEn: "Brand Work",
  },
  {
    id: "accounting-firm",
    type: "image",
    category: "studio",
    src: "/gallery/08-accounting-firm.jpg",
    titleFa: "تولید محتوای تخصصی حوزه مالی و حسابداری",
    titleEn: "Finance & Accounting Content Production",
    tagFa: "مالی و حسابداری",
    tagEn: "Finance",
  },
  {
    id: "video-host",
    type: "image",
    category: "studio",
    src: "/gallery/09-video-host.jpg",
    titleFa: "آماده‌سازی ضبط ویدئوی تبلیغاتی",
    titleEn: "Preparing for Commercial Shoot",
    tagFa: "تولید ویدئو",
    tagEn: "Video Shoot",
  },
  {
    id: "presenter",
    type: "image",
    category: "studio",
    src: "/gallery/10-presenter.jpg",
    titleFa: "ضبط محتوای تصویری با تجهیزات حرفه‌ای",
    titleEn: "Recording with Professional Audio Gear",
    tagFa: "تولید محتوا",
    tagEn: "Content",
  },
  {
    id: "conference-hall",
    type: "image",
    category: "events",
    src: "/gallery/11-conference-hall.jpg",
    titleFa: "حضور در رویدادها و سمینارهای تخصصی",
    titleEn: "Industry Seminars & Conferences",
    tagFa: "رویداد",
    tagEn: "Conference",
  },
  {
    id: "seminar-audience",
    type: "image",
    category: "events",
    src: "/gallery/12-seminar-audience.jpg",
    titleFa: "مشارکت و پوشش همایش‌های تخصصی",
    titleEn: "Seminar Participation & Coverage",
    tagFa: "سمینار",
    tagEn: "Seminar",
  },
  {
    id: "seminar-badge",
    type: "image",
    category: "events",
    src: "/gallery/13-seminar-badge.jpg",
    titleFa: "سمینار تخصصی حسابدار آینده",
    titleEn: "Accountant of the Future Conference",
    tagFa: "سمینار",
    tagEn: "Seminar",
  },
];

export function GallerySlider() {
  const { locale, dir } = useLanguage();
  const isFa = locale === "fa";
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
    { key: "all", label: isFa ? "همه" : "All" },
    { key: "video", label: isFa ? "ویدئو" : "Video" },
    { key: "studio", label: isFa ? "تولید محتوا و استودیو" : "Studio & Content" },
    { key: "events", label: isFa ? "رویدادها و همایش‌ها" : "Events & Seminars" },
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
                {isFa ? "گالری و نمونه‌کارها" : "Gallery & Portfolio"}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-4xl dark:text-white">
              {isFa
                ? "تصاویر پشت‌صحنه، رویدادها و نمونه ویدئو"
                : "Behind the Scenes, Events & Video Reel"}
            </h2>
            <p className="mt-2.5 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
              {isFa
                ? "روی هر تصویر یا ویدئو کلیک کنید تا در ابعاد کامل نمایش داده شود."
                : "Click any photo or video to view it in full screen."}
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
                aria-label={isFa ? "قبلی" : "Previous"}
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
                aria-label={isFa ? "بعدی" : "Next"}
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
                  alt={isFa ? item.titleFa : item.titleEn}
                  fill
                  sizes="290px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* Top Tag */}
                <span className="absolute top-3 start-3 inline-flex items-center gap-1 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-violet-800 backdrop-blur-sm dark:bg-[#140f26]/90 dark:text-violet-200">
                  {item.type === "video" && <Film className="h-3 w-3" />}
                  {isFa ? item.tagFa : item.tagEn}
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
                  {isFa ? item.titleFa : item.titleEn}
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
                    {isFa ? openItem.titleFa : openItem.titleEn}
                  </p>
                  <p className="text-[11px] text-violet-300">
                    {isFa ? openItem.tagFa : openItem.tagEn} •{" "}
                    {(activeIndex ?? 0) + 1} / {filtered.length}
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
                      alt={isFa ? openItem.titleFa : openItem.titleEn}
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
                      aria-label="Previous"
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
                      aria-label="Next"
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
