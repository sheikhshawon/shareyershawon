import type { Metadata } from "next";

import {
  AboutCallToAction,
  AboutPageHero,
  ExperienceJourney,
  PersonalIntroduction,
  PersonalMission,
  SkillsExpertise,
  WhyWorkWithMe,
} from "@/components/about/about-sections";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Shareyer Shawon, a web developer and Founder/CEO of Enif IT Services Ltd. specializing in WordPress, Shopify, custom websites, optimization, and Next.js.",
};

export default function AboutPage() {
  return (
    <>
      <AboutPageHero />
      <PersonalIntroduction />
      <ExperienceJourney />
      <SkillsExpertise />
      <WhyWorkWithMe />
      <PersonalMission />
      <AboutCallToAction />
    </>
  );
}
