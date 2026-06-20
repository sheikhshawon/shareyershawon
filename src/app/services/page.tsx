import type { Metadata } from "next";

import {
  FeaturedServices,
  ServicesGrid,
} from "@/components/services/services-grid";
import { ServicesHero } from "@/components/services/services-hero";
import {
  ServiceProcess,
  WhyChooseMe,
} from "@/components/services/service-process";
import { ServicesCta } from "@/components/services/services-cta";

export const metadata: Metadata = {
  title: "Web Development Services",
  description:
    "Professional WordPress, Shopify, custom website, business website, optimization, and Next.js development services from Shareyer Shawon.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <FeaturedServices />
      <ServiceProcess />
      <WhyChooseMe />
      <ServicesCta />
    </>
  );
}
