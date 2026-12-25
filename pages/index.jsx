import Head from "next/head";
import AchievementsSection from "@/components/sections/AchievementsSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import CredentialsSection from "@/components/sections/CredentialsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ResearchSection from "@/components/sections/ResearchSection";

export default function Home() {
  return (
    <>
      <Head>
        <title>Muhammad Burhan Ahmed | AI &amp; Computer Vision</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Portfolio of Muhammad Burhan Ahmed, Computer Vision and AI engineer."
        />
      </Head>

      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <ResearchSection />
        <AchievementsSection />
        <CredentialsSection />
        <ContactSection />
      </main>
    </>
  );
}
