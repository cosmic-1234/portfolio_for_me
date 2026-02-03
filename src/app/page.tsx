"use client";

import GlassNavigation from "@/components/GlassNavigation";
import HeroSection from "@/components/HeroSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import LeetCodeTerminal from "@/components/LeetCodeTerminal";
import ProjectGallery from "@/components/ProjectGallery";
import SkillRadar from "@/components/SkillRadar";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden text-white selection:bg-electric-amber selection:text-obsidian">
      <GlassNavigation />

      <HeroSection />

      <ExperienceTimeline />

      <LeetCodeTerminal />

      <ProjectGallery />

      <SkillRadar />

      <ContactSection />

      <footer className="py-8 text-center border-t border-white/10 bg-black/50 backdrop-blur-sm">
        <p className="text-gray-500 font-mono text-sm">
          &copy; 2077 Shrirang Wanikar. System Status: <span className="text-green-500">OPTIMAL</span>
        </p>
      </footer>
    </main>
  );
}
