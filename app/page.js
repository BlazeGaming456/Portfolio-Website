import fs from "fs";
import path from "path";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

function resolveProfileImage() {
  const candidates = [
    "profile.jpg",
    "profile.jpeg",
    "profile.png",
    "profile.webp",
  ];
  const publicDir = path.join(process.cwd(), "public");

  for (const filename of candidates) {
    if (fs.existsSync(path.join(publicDir, filename))) {
      return `/${filename}`;
    }
  }

  return null;
}

export default function HomePage() {
  const profileSrc = resolveProfileImage();

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero profileSrc={profileSrc} />
        <AboutSection id="aboutme" />
        <Projects id="projects" />
      </main>
      <Footer id="contact" />
    </div>
  );
}
