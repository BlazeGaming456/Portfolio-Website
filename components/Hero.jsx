"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

function PortraitFrame({ profileSrc }) {
  return (
    <div className="relative w-full max-w-[300px] sm:max-w-[320px] mx-auto">
      {/* Subtle corner registration marks */}
      <span
        aria-hidden="true"
        className="absolute -top-2 -left-2 w-3.5 h-3.5 border-t border-l border-[#00f5a0]/60 pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="absolute -top-2 -right-2 w-3.5 h-3.5 border-t border-r border-[#00f5a0]/60 pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-2 -left-2 w-3.5 h-3.5 border-b border-l border-[#00f5a0]/60 pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-2 -right-2 w-3.5 h-3.5 border-b border-r border-[#00f5a0]/60 pointer-events-none"
      />

      <div className="rounded-xl border border-white/[0.1] bg-[#111215] p-2.5 shadow-2xl">
        <div className="relative aspect-[4/5] w-full rounded-lg overflow-hidden bg-[#0c0d10] border border-white/[0.06]">
          {profileSrc ? (
            <Image
              src={profileSrc}
              alt="Ajin Chundakkattu Raju"
              fill
              priority
              sizes="(max-width: 768px) 300px, 320px"
              className="object-cover object-center"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0c0d10] bg-architectural-grid px-6">
              {/* Minimalist architectural portrait silhouette / monogram */}
              <div className="w-24 h-24 rounded-full border border-[#00f5a0]/30 bg-[#121418] flex items-center justify-center shadow-inner">
                <span className="font-mono text-2xl font-semibold tracking-wider text-[#00f5a0]">
                  ACR
                </span>
              </div>
              <div className="mt-5 text-center space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-300">
                  Ajin C. Raju
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                  Full-Stack · AI &amp; ML
                </p>
              </div>
            </div>
          )}

          {/* Subtle bottom edge gradient for readability */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#09090b]/70 to-transparent" />
        </div>

        {/* Frame footer metadata */}
        <div className="pt-2.5 px-1 flex items-center justify-between font-mono text-[11px] text-zinc-500">
          <span className="text-zinc-400">AJIN // DEV</span>
          <span className="inline-flex items-center gap-1.5 text-[#00f5a0]/90">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f5a0]" />
            <span>IIIT JABALPUR</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Hero({ profileSrc }) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.07]">
      {/* Subtle architectural background grid with soft radial fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_45%,transparent_100%)]"
      />

      <div className="relative max-w-6xl mx-auto px-6 pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Subtle Location / Degree Tag */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-white/[0.08] bg-[#111215] text-xs font-mono text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f5a0]" />
              <span>BTech ECE · IIIT Jabalpur · Kerala</span>
            </div>

            {/* Name Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.08] text-zinc-50">
              Ajin Chundakkattu{" "}
              <span className="text-[#00f5a0]">Raju</span>
            </h1>

            {/* Positioning Copy */}
            <div className="space-y-3 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
              <p>
                <span className="text-zinc-100 font-medium">Next.js</span>{" "}
                developer exploring{" "}
                <span className="text-[#00f5a0] font-medium">AI &amp; ML</span>{" "}
                to create intelligent web experiences.
              </p>
              <p>
                Passionate about building{" "}
                <span className="text-zinc-100 font-medium">
                  Scalable Applications
                </span>{" "}
                and training my own{" "}
                <span className="text-[#00f5a0] font-medium">AI Models</span>{" "}
                for smarter solutions.
              </p>
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00f5a0] text-[#09090b] font-semibold text-sm hover:bg-[#00d98a] transition-colors duration-200"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/resume_august.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg border border-white/[0.14] bg-[#111215] text-zinc-200 font-medium text-sm hover:border-[#00f5a0]/70 hover:text-[#00f5a0] transition-colors duration-200"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="flex items-center gap-1.5 sm:ml-2">
                <a
                  href="https://github.com/BlazeGaming456"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-lg border border-white/[0.08] bg-[#111215] text-zinc-400 hover:text-[#00f5a0] hover:border-[#00f5a0]/40 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ajin-chundakkattu-raju/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-lg border border-white/[0.08] bg-[#111215] text-zinc-400 hover:text-[#00f5a0] hover:border-[#00f5a0]/40 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:ajincraju@gmail.com"
                  aria-label="Email"
                  className="p-2.5 rounded-lg border border-white/[0.08] bg-[#111215] text-zinc-400 hover:text-[#00f5a0] hover:border-[#00f5a0]/40 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Photo Frame */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <PortraitFrame profileSrc={profileSrc} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
