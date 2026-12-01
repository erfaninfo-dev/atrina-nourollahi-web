"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const channelIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  phone: Phone,
  whatsapp: MessageCircle,
  telegram: Send,
  instagram: Instagram,
  linkedin: Linkedin,
  email: Mail,
};

export function Contact() {
  const { dict, selectedService } = useLanguage();
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !service) {
      setError(dict.contact.form.requiredError);
      return;
    }
    setError("");
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const resetForm = () => {
    setName("");
    setContactInfo("");
    setService("");
    setBudget("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <section id="contact" className="relative py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-6 bg-violet-700 dark:bg-violet-400" />
            <span className="text-xs font-semibold text-violet-700 sm:text-sm dark:text-violet-300">
              {dict.contact.eyebrow}
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold text-slate-950 sm:text-4xl dark:text-white">
            {dict.contact.title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            {dict.contact.subtitle}
          </p>
        </div>

        <div className="mt-8 grid gap-7 sm:mt-10 lg:grid-cols-12">
          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-violet-100 bg-white p-6 shadow-[0_20px_55px_rgba(124,58,237,0.07)] sm:p-8 lg:col-span-7 dark:border-violet-900/50 dark:bg-[#140f26]"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-100 text-violet-600 dark:bg-violet-950 dark:text-violet-300">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                  {dict.contact.form.successTitle}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {dict.contact.form.successDesc}
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-7 rounded-full border border-violet-200 px-6 py-2.5 text-sm font-semibold text-violet-700 transition-colors hover:bg-violet-50 dark:border-violet-800 dark:text-violet-200 dark:hover:bg-violet-950/60"
                >
                  {dict.contact.form.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {dict.contact.form.nameLabel} *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={dict.contact.form.namePlaceholder}
                      className="w-full rounded-2xl border border-violet-200/80 bg-[#fcfbff] px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-violet-900/60 dark:bg-[#1a1432] dark:text-white dark:placeholder:text-slate-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="client-contact"
                      className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {dict.contact.form.contactLabel} *
                    </label>
                    <input
                      id="client-contact"
                      type="text"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder={dict.contact.form.contactPlaceholder}
                      className="w-full rounded-2xl border border-violet-200/80 bg-[#fcfbff] px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-violet-900/60 dark:bg-[#1a1432] dark:text-white dark:placeholder:text-slate-500"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="client-service"
                      className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {dict.contact.form.serviceLabel} *
                    </label>
                    <select
                      id="client-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-2xl border border-violet-200/80 bg-[#fcfbff] px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-violet-900/60 dark:bg-[#1a1432] dark:text-white"
                    >
                      <option value="">{dict.contact.form.servicePlaceholder}</option>
                      {dict.contact.form.serviceOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="client-budget"
                      className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {dict.contact.form.budgetLabel}
                    </label>
                    <select
                      id="client-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-2xl border border-violet-200/80 bg-[#fcfbff] px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-violet-900/60 dark:bg-[#1a1432] dark:text-white"
                    >
                      <option value="">{dict.contact.form.budgetPlaceholder}</option>
                      {dict.contact.form.budgetOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="client-message"
                    className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {dict.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="client-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={dict.contact.form.messagePlaceholder}
                    className="w-full resize-none rounded-2xl border border-violet-200/80 bg-[#fcfbff] px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-violet-900/60 dark:bg-[#1a1432] dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>

                {error && (
                  <p className="rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-600 dark:bg-rose-950/50 dark:text-rose-300">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:bg-violet-700 disabled:opacity-60"
                >
                  <span>
                    {submitting
                      ? dict.contact.form.submitting
                      : dict.contact.form.submit}
                  </span>
                </button>
              </form>
            )}
          </motion.div>

          {/* Direct Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between rounded-3xl border border-violet-100 bg-gradient-to-b from-violet-50/70 to-white p-6 sm:p-8 lg:col-span-5 dark:border-violet-900/50 dark:from-violet-950/40 dark:to-[#140f26]"
          >
            <div>
              {/* Founder Official Avatar Header */}
              <div className="mb-6 flex items-center gap-3.5 rounded-2xl border border-violet-100 bg-white/90 p-3.5 shadow-sm dark:border-violet-900/60 dark:bg-[#191330]">
                <div className="relative h-14 w-14 shrink-0">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-violet-500/30">
                    <Image
                      src="/images/atrina-avatar.jpg?v=3"
                      alt={dict.brand.name}
                      fill
                      sizes="56px"
                      className="object-cover object-[58%_26%]"
                    />
                  </div>
                  <span className="absolute bottom-0 end-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 dark:border-[#191330]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {dict.brand.name}
                  </p>
                  <p className="text-xs font-medium text-violet-600 dark:text-violet-300">
                    {dict.brand.role}
                  </p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {dict.contact.direct.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {dict.contact.direct.subtitle}
              </p>

              <div className="mt-6 space-y-3">
                {dict.contact.direct.channels.map((ch) => {
                  const Icon = channelIcons[ch.id] ?? Mail;
                  return (
                    <a
                      key={ch.id}
                      href={ch.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-violet-100 bg-white px-4 py-3.5 transition-all hover:border-violet-300 hover:shadow-md hover:shadow-violet-500/5 dark:border-violet-900/60 dark:bg-[#191330] dark:hover:border-violet-700"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition-colors group-hover:bg-violet-600 group-hover:text-white dark:bg-violet-950/80 dark:text-violet-300">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-slate-900 dark:text-white">
                            {ch.label}
                          </p>
                          <p
                            dir="ltr"
                            className="text-xs text-slate-500 dark:text-slate-400"
                          >
                            {ch.value}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-violet-600 opacity-0 transition-opacity group-hover:opacity-100 dark:text-violet-300">
                        ↗
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2.5 rounded-2xl bg-violet-100/70 px-4 py-3 text-xs font-medium text-violet-800 dark:bg-violet-950/70 dark:text-violet-200">
              <Clock className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300" />
              <span>{dict.contact.direct.responseTime}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
