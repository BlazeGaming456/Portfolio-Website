"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    title: "Harbinger",
    featured: true,
    description:
      "A third-party API degradation detection engine that identifies incidents before vendors acknowledge them. Analyzes response time distributions, error rates, and timeout patterns to compute a real-time degradation confidence score — alerting teams ahead of status page updates.",
    image: "/harbinger.png",
    tech: [
      "Node.js",
      "Fastify",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Docker",
      "AWS",
    ],
    link: "https://github.com/BlazeGaming456/harbinger",
  },
  {
    title: "FinGuard",
    description:
      "A personal finance management app that uses ML for financial forecasting, simulation and analysis.",
    image: "/finguard.png",
    tech: ["Next.js", "Tailwind CSS", "Prophet", "Recharts", "PostgreSQL"],
    link: "https://github.com/BlazeGaming456/FinGuard",
  },
  {
    title: "Skill Slate",
    description:
      "A modern full-stack web app that empowers developers and tech professionals to generate, improve, and optimize resumes and cover letters using AI. Features ATS analysis, job match scoring, and more.",
    image: "/skillslate.png",
    tech: [
      "Next.js",
      "Tailwind CSS",
      "PostgreSQL",
      "Gemini API",
      "LaTeX",
      "pdf-parse",
    ],
    link: "https://github.com/BlazeGaming456/SkillSlate",
  },
  {
    title: "VQA with CNN-LSTM & Fuzzy Logic",
    description:
      "A Visual Question Answering system combining a pre-trained ResNet-50 image encoder, an LSTM question encoder, and a fuzzy logic confidence grader on the DAQUAR dataset to output answers with interpretable linguistic confidence labels.",
    image: "/vqa.jpg",
    tech: ["PyTorch", "ResNet-50", "LSTM", "Fuzzy Logic", "Python"],
    link: "https://github.com/BlazeGaming456/VQA-with-CNN-LSTM-and-Fuzzy-Logic",
  },
  {
    title: "AIoT Water Quality Analyzer",
    description:
      "An AIoT-based water purity monitoring platform that streams live sensor telemetry through Firebase and applies an ML classification model inside a Django web dashboard to assess water potability.",
    image: "/water-quality.jpg",
    tech: ["Python", "Django", "Firebase", "ML Classification", "AIoT"],
    link: "https://github.com/BlazeGaming456/Water_Quality_App",
  },
  {
    title: "Delivery ReRoute AI",
    description:
      "An AI-powered delivery rerouting system that dynamically adjusts shipment routes based on warehouse availability and optimized pathfinding. Implements A* algorithm and Google Maps visualization.",
    image: "/delivery.png",
    tech: ["Next.js", "A* Algorithm", "Google Maps API"],
    link: "https://github.com/BlazeGaming456/Delivery_ReRouteAi",
  },
];

function TechBadges({ tech }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tech.map((item) => (
        <li
          key={item}
          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-zinc-300"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function FeaturedProjectCard({ project, indexLabel }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="group md:col-span-2 rounded-2xl border border-[#00f5a0]/25 bg-[#111215] p-5 sm:p-6 hover:border-[#00f5a0]/60 transition-colors duration-300"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Framed Screenshot */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/[0.08] bg-[#0a0b0d]">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 540px"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#00f5a0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00f5a0]" />
                <span>{indexLabel} · Featured Project</span>
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-zinc-50 group-hover:text-[#00f5a0] transition-colors duration-200">
              {project.title}
            </h3>

            <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed">
              {project.description}
            </p>
          </div>

          <TechBadges tech={project.tech} />

          <div className="pt-1">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00f5a0] text-[#09090b] font-semibold text-sm hover:bg-[#00d98a] transition-colors duration-200"
            >
              <Github className="w-4 h-4" />
              <span>View Source</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectCard({ project, indexLabel, wide = false, delay = 0 }) {
  if (wide) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, delay, ease: "easeOut" }}
        className="group md:col-span-2 rounded-2xl border border-white/[0.08] bg-[#111215] p-5 sm:p-6 hover:border-[#00f5a0]/45 transition-colors duration-300"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/[0.08] bg-[#0a0b0d]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="font-mono text-xs text-zinc-500">
                {indexLabel}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.015em] text-zinc-100 group-hover:text-[#00f5a0] transition-colors duration-200">
                {project.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {project.description}
              </p>
            </div>

            <TechBadges tech={project.tech} />

            <div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 hover:text-[#00f5a0] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View Source</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
      className="group rounded-2xl border border-white/[0.08] bg-[#111215] p-5 flex flex-col justify-between hover:border-[#00f5a0]/45 transition-colors duration-300"
    >
      <div className="space-y-4">
        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/[0.08] bg-[#0a0b0d]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 520px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-zinc-500">
              {indexLabel}
            </span>
          </div>
          <h3 className="text-xl font-bold tracking-[-0.015em] text-zinc-100 group-hover:text-[#00f5a0] transition-colors duration-200">
            {project.title}
          </h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>

      <div className="pt-5 mt-5 border-t border-white/[0.06] space-y-4">
        <TechBadges tech={project.tech} />

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 hover:text-[#00f5a0] transition-colors"
        >
          <Github className="w-4 h-4" />
          <span>View Source</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects({ id }) {
  const [featuredProject, ...otherProjects] = projects;

  return (
    <section id={id} className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00f5a0]">
              02 / Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-zinc-50">
              Projects
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Full-stack systems, developer tooling, and machine-learning
            applications built with modern web and backend infrastructure.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FeaturedProjectCard project={featuredProject} indexLabel="01" />

          {otherProjects.map((project, idx) => {
            const number = String(idx + 2).padStart(2, "0");
            const isLastOdd =
              otherProjects.length % 2 === 1 &&
              idx === otherProjects.length - 1;

            return (
              <ProjectCard
                key={project.title}
                project={project}
                indexLabel={number}
                wide={isLastOdd}
                delay={(idx % 2) * 0.06}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
