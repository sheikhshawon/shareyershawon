import type { ServiceContent } from "@/content/types";

const standardProcess = [
  {
    title: "Discovery",
    description:
      "We clarify the business goal, audience, scope, constraints, and what the website needs to achieve.",
  },
  {
    title: "Strategy",
    description:
      "I shape the site structure, user journey, technical direction, and priorities before production begins.",
  },
  {
    title: "Design & Development",
    description:
      "The approved direction becomes a responsive, polished, and maintainable website.",
  },
  {
    title: "Launch",
    description:
      "The website is tested across devices, prepared for search, and deployed with a careful launch process.",
  },
  {
    title: "Support & Optimization",
    description:
      "Post-launch guidance and focused improvements help the website keep supporting the business.",
  },
];

export const servicesContent: ServiceContent[] = [
  {
    number: "01",
    title: "Custom Website Development",
    slug: "custom-website-development",
    summary:
      "A purpose-built website for businesses that need unique functionality, tighter control, or a digital experience that cannot come from a template.",
    href: "/services/custom-website-development",
    detail: {
      title: "Built around your exact requirements",
      description: [
        "Custom development gives your business a website shaped around its real workflows, goals, and users instead of forcing the project into an unsuitable template.",
      ],
      process: standardProcess,
      included: [
        "Tailored functionality",
        "Responsive interface",
        "Scalable code structure",
        "Deployment support",
      ],
    },
    sourceUrl: "https://shareyershawon.com/services/custom-website-development",
  },
  {
    number: "02",
    title: "WordPress Development",
    slug: "wordpress-development",
    summary:
      "A flexible WordPress website that is easy to manage, professionally structured, and designed to help customers understand and trust your business.",
    href: "/services/wordpress-development",
    detail: {
      title: "A manageable website without compromising quality",
      description: [
        "I build WordPress websites with careful content structure, responsive layouts, and practical editing workflows for the people who will manage them.",
      ],
      process: standardProcess,
      included: [
        "Custom WordPress build",
        "Easy content management",
        "Responsive development",
        "Performance foundations",
      ],
    },
    sourceUrl: "https://shareyershawon.com/services/wordpress-development",
  },
  {
    number: "03",
    title: "Shopify Development",
    slug: "shopify-development",
    summary:
      "A polished Shopify storefront with clearer product journeys, stronger buyer confidence, and fewer points of friction before checkout.",
    href: "/services/shopify-development",
    detail: {
      title: "A storefront built to make buying easier",
      description: [
        "From collection structure to product detail and conversion paths, every part of the store is considered around how customers browse and buy.",
      ],
      process: standardProcess,
      included: [
        "Storefront development",
        "Product journey design",
        "App integration",
        "Conversion-focused setup",
      ],
    },
    sourceUrl: "https://shareyershawon.com/services/shopify-development",
  },
  {
    number: "04",
    title: "Business Website Development",
    slug: "business-website-development",
    summary:
      "A credible, conversion-focused business website that explains your value clearly and gives the right visitors a confident next step.",
    href: "/services/business-website-development",
    detail: {
      title: "Turn your website into a useful business asset",
      description: [
        "The focus is clarity: what you offer, why it matters, why visitors should trust you, and what they should do next.",
      ],
      process: standardProcess,
      included: [
        "Conversion-led structure",
        "Trust-building content layout",
        "Mobile-first experience",
        "Lead generation paths",
      ],
    },
    sourceUrl:
      "https://shareyershawon.com/services/business-website-development",
  },
  {
    number: "05",
    title: "Website Optimization",
    slug: "website-optimization",
    summary:
      "Focused improvements to speed, usability, technical SEO, and conversion paths so your existing website works harder for the business.",
    href: "/services/website-optimization",
    detail: {
      title: "Improve the website you already have",
      description: [
        "A structured review identifies the issues that create friction, weaken trust, or slow down the user journey before the highest-impact improvements are implemented.",
      ],
      process: standardProcess,
      included: [
        "Performance audit",
        "Speed improvements",
        "Usability refinement",
        "Technical SEO foundations",
      ],
    },
    sourceUrl: "https://shareyershawon.com/services/website-optimization",
  },
  {
    number: "06",
    title: "Next.js / Modern Frontend Development",
    slug: "nextjs-frontend-development",
    summary:
      "Fast, responsive frontend development with Next.js for products and websites that need modern performance, maintainability, and room to scale.",
    href: "/services/nextjs-frontend-development",
    detail: {
      title: "Modern frontend engineering without unnecessary complexity",
      description: [
        "I translate clear product and design requirements into accessible, maintainable interfaces using current Next.js and frontend practices.",
      ],
      process: standardProcess,
      included: [
        "Next.js App Router",
        "Responsive component systems",
        "Performance-focused delivery",
        "Accessible UI implementation",
      ],
    },
    sourceUrl:
      "https://shareyershawon.com/services/nextjs-frontend-development",
  },
];
