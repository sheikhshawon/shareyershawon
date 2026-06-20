import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { RelatedServices } from "@/components/services/related-services";
import { ServiceBenefits } from "@/components/services/service-benefits";
import {
  ServiceDetailContent,
  ServiceTools,
} from "@/components/services/service-detail-content";
import { ServiceDetailCta } from "@/components/services/service-detail-cta";
import { ServiceDetailHero } from "@/components/services/service-detail-hero";
import { ServiceFaq } from "@/components/services/service-faq";
import { ServiceProcessDetail } from "@/components/services/service-process-detail";
import { getServiceDetailContent } from "@/content/service-details";
import { servicesContent } from "@/content/services";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

function getService(slug: string) {
  return servicesContent.find((service) => service.slug === slug);
}

export function generateStaticParams() {
  return servicesContent.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  const detail = getServiceDetailContent(slug);

  if (!service || !detail) {
    notFound();
  }

  return {
    title: service.title,
    description: detail.heroDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Shareyer Shawon`,
      description: detail.heroDescription,
      type: "website",
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  const detail = getServiceDetailContent(slug);

  if (!service || !detail) {
    notFound();
  }

  return (
    <>
      <ServiceDetailHero service={service} detail={detail} />
      <ServiceDetailContent service={service} detail={detail} />
      <ServiceBenefits service={service} detail={detail} />
      <ServiceProcessDetail service={service} />
      <ServiceTools service={service} detail={detail} />
      <ServiceFaq detail={detail} />
      <RelatedServices detail={detail} />
      <ServiceDetailCta service={service} />
    </>
  );
}
