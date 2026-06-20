import {
  AboutPreview,
  BlogPreview,
  FeaturedProjects,
  FinalCallToAction,
  HomeHero,
  NewsletterSection,
  ProcessSection,
  ServicesPreview,
} from "@/components/home/home-sections";

export default function Home() {
  return (
    <>
      <HomeHero />
      <AboutPreview />
      <ServicesPreview />
      <FeaturedProjects />
      <ProcessSection />
      <BlogPreview />
      <NewsletterSection />
      <FinalCallToAction />
    </>
  );
}
