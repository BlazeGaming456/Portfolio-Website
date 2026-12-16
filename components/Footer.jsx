"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, FileText, Mail, Check, Copy, ArrowUpRight } from "lucide-react";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/BlazeGaming456",
    icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ajin-chundakkattu-raju/",
    icon: Linkedin,
    external: true,
  },
  {
    label: "Resume",
    href: "/resume_august.pdf",
    icon: FileText,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:ajincraju@gmail.com",
    icon: Mail,
    external: false,
  },
];

export default function Footer({ id }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("ajincraju@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <footer
      id={id}
      className="border-t border-white/[0.08] bg-[#09090b] py-16 md:py-20"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-12 border-b border-white/[0.07]"
        >
          <div className="space-y-4 max-w-md">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00f5a0]">
              03 / Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-zinc-50">
              Let&apos;s build something together.
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Open to software engineering internships, full-stack projects, and
              AI/ML collaborations.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="mailto:ajincraju@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00f5a0] text-[#09090b] font-semibold text-sm hover:bg-[#00d98a] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>ajincraju@gmail.com</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/[0.12] bg-[#111215] font-mono text-xs text-zinc-300 hover:border-[#00f5a0]/60 hover:text-[#00f5a0] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#00f5a0]" />
                    <span className="text-[#00f5a0]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Link List */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {SOCIAL_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between gap-4 px-4 py-3 rounded-xl border border-white/[0.08] bg-[#111215] text-sm font-medium text-zinc-300 hover:border-[#00f5a0]/50 hover:text-[#00f5a0] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-zinc-400 group-hover:text-[#00f5a0] transition-colors" />
                    <span>{item.label}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-[#00f5a0] transition-colors" />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Ajin Chundakkattu Raju</p>
          <p>Pullad, Kerala · IIIT Jabalpur</p>
        </div>
      </div>
    </footer>
  );
}
