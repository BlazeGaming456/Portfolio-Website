"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, ArrowUpRight, MapPin, GraduationCap, Code2 } from "lucide-react";

const REPL_ENTRIES = [
  {
    key: "location",
    prompt: "Ajin.location",
    type: "string",
    value: "Pullad, Pathanamthitta, Kerala",
  },
  {
    key: "education",
    prompt: "Ajin.education",
    type: "string",
    value:
      "BTech. Electronics & Communication Engineering - IIIT Jabalpur, Madhya Pradesh",
  },
  {
    key: "languages",
    prompt: "Ajin.languages",
    type: "array",
    value: ["Next.js", "C++", "Python"],
  },
  {
    key: "interests",
    prompt: "Ajin.interests",
    type: "array",
    value: ["badminton", "travelling", "reading", "movies"],
  },
  {
    key: "contact",
    prompt: "Ajin.contact",
    type: "links",
    value: [
      { label: "mailto:ajincraju@gmail.com", href: "mailto:ajincraju@gmail.com", external: false },
      {
        label: "linkedin.com/in/ajin-chundakkattu-raju",
        href: "https://www.linkedin.com/in/ajin-chundakkattu-raju/",
        external: true,
      },
      {
        label: "github.com/BlazeGaming456",
        href: "https://github.com/BlazeGaming456",
        external: true,
      },
    ],
  },
  {
    key: "resume",
    prompt: "Ajin.resume",
    type: "link",
    value: { label: "/resume_august.pdf", href: "/resume_august.pdf" },
  },
];

export default function AboutSection({ id }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("ajincraju@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section id={id} className="py-20 md:py-28 border-b border-white/[0.07]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Summary */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00f5a0]">
                01 / About Me
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-zinc-50">
                Engineering web systems &amp; applied AI.
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                From Pullad, Kerala, currently pursuing my BTech in Electronics
                &amp; Communication Engineering at IIIT Jabalpur. I focus on
                shipping full-stack web products in Next.js alongside practical
                machine learning workflows.
              </p>
            </div>

            {/* Clean Spec Rows */}
            <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
              <div className="py-3.5 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#00f5a0] mt-0.5 shrink-0" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Location
                  </p>
                  <p className="text-sm text-zinc-200 mt-0.5">
                    Pullad, Pathanamthitta, Kerala
                  </p>
                </div>
              </div>

              <div className="py-3.5 flex items-start gap-3">
                <GraduationCap className="w-4 h-4 text-[#00f5a0] mt-0.5 shrink-0" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Education
                  </p>
                  <p className="text-sm text-zinc-200 mt-0.5">
                    BTech ECE — IIIT Jabalpur, Madhya Pradesh
                  </p>
                </div>
              </div>

              <div className="py-3.5 flex items-start gap-3">
                <Code2 className="w-4 h-4 text-[#00f5a0] mt-0.5 shrink-0" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Core Languages
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {["Next.js", "C++", "Python"].map((lang) => (
                      <span
                        key={lang}
                        className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] font-mono text-xs text-zinc-300"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Terminal / REPL */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="rounded-xl border border-white/[0.09] bg-[#111215] overflow-hidden shadow-2xl">
              {/* Terminal Chrome */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.07] bg-[#15171b]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00f5a0]/70" />
                  <span className="ml-2 font-mono text-xs text-zinc-400">
                    ajin.profile.ts
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/[0.08] bg-white/[0.03] font-mono text-[11px] text-zinc-400 hover:text-[#00f5a0] hover:border-[#00f5a0]/40 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-[#00f5a0]" />
                      <span className="text-[#00f5a0]">Copied email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>

              {/* REPL Body */}
              <div className="p-5 sm:p-6 font-mono text-[13px] sm:text-sm leading-relaxed space-y-4">
                {REPL_ENTRIES.map((entry) => (
                  <div key={entry.key} className="space-y-1">
                    <div className="flex items-center gap-2 text-zinc-400">
                      <span className="text-[#00f5a0] select-none">&gt;</span>
                      <span className="text-zinc-200">{entry.prompt}</span>
                    </div>

                    {entry.type === "string" && (
                      <div className="pl-4 text-zinc-400 break-words">
                        &quot;<span className="text-zinc-300">{entry.value}</span>&quot;
                      </div>
                    )}

                    {entry.type === "array" && (
                      <div className="pl-4 text-zinc-400 flex flex-wrap items-center gap-x-1">
                        <span>[</span>
                        {entry.value.map((item, idx) => (
                          <span key={item} className="inline-flex items-center">
                            <span>&quot;</span>
                            <span className="text-[#00f5a0]/90">{item}</span>
                            <span>&quot;</span>
                            {idx < entry.value.length - 1 && (
                              <span className="text-zinc-500 mr-1">,</span>
                            )}
                          </span>
                        ))}
                        <span>]</span>
                      </div>
                    )}

                    {entry.type === "links" && (
                      <div className="pl-4 text-zinc-400 space-y-1">
                        <div>[</div>
                        <div className="pl-4 space-y-1">
                          {entry.value.map((link, idx) => (
                            <div key={link.href} className="break-all">
                              &quot;
                              <a
                                href={link.href}
                                target={link.external ? "_blank" : undefined}
                                rel={link.external ? "noopener noreferrer" : undefined}
                                className="text-[#00f5a0] hover:underline underline-offset-4"
                              >
                                {link.label}
                              </a>
                              &quot;
                              {idx < entry.value.length - 1 && (
                                <span className="text-zinc-500">,</span>
                              )}
                            </div>
                          ))}
                        </div>
                        <div>]</div>
                      </div>
                    )}

                    {entry.type === "link" && (
                      <div className="pl-4 text-zinc-400">
                        &quot;
                        <a
                          href={entry.value.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#00f5a0] hover:underline underline-offset-4"
                        >
                          <span>{entry.value.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                        &quot;
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
