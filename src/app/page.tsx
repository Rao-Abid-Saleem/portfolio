import MainLayout from "@/components/MainLayout";
import HeroSection from "@/components/HeroSection";
import TechMarquee from "@/components/TechMarquee";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import SkillsSection from "@/components/SkillsSection";
import AboutSection from "@/components/AboutSection";
import WorkspaceSection from "@/components/WorkspaceSection";
import ProcessSection from "@/components/ProcessSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <MainLayout>
      <HeroSection />
      <TechMarquee />
      <ProjectsSection />
      <ServicesSection />
      <SkillsSection />
      <AboutSection />
      <WorkspaceSection />
      <ProcessSection />
      <ExperienceSection />
      <ContactSection />
    </MainLayout>
  );
}
