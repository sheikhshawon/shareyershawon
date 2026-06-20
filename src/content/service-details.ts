import type { ServiceDetailPageContent } from "@/content/types";

export const serviceDetailContent: ServiceDetailPageContent[] = [
  {
    slug: "custom-website-development",
    label: "Custom development",
    heroHeadline:
      "A custom website built around how your business actually works.",
    heroDescription:
      "For businesses that need more than a template: a fast, flexible, conversion-focused website with clean code and room for long-term growth.",
    problems: [
      "Templates force your content or workflow into the wrong structure.",
      "Your website needs functionality that standard platforms cannot provide cleanly.",
      "The current experience feels slow, inconsistent, or difficult to extend.",
      "You need control over performance, interface quality, and future development.",
    ],
    includedDetails: [
      {
        title: "Technical planning",
        description:
          "Clear architecture, feature priorities, and platform decisions before development begins.",
      },
      {
        title: "Custom interface development",
        description:
          "Responsive pages and components built around your users, content, and brand.",
      },
      {
        title: "Business-specific functionality",
        description:
          "Purpose-built workflows and integrations without unnecessary plugin dependence.",
      },
      {
        title: "Testing & deployment",
        description:
          "Cross-device testing, performance checks, and a structured production launch.",
      },
    ],
    benefits: [
      {
        title: "More flexibility",
        description:
          "The experience follows the business requirement instead of a theme limitation.",
      },
      {
        title: "Stronger performance",
        description:
          "Lean implementation keeps the important user journeys fast and focused.",
      },
      {
        title: "Cleaner user experience",
        description:
          "Every screen and interaction has a clear role in helping visitors move forward.",
      },
      {
        title: "Long-term maintainability",
        description:
          "A structured foundation makes future improvements safer and easier to plan.",
      },
    ],
    tools: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "REST APIs",
      "Git",
    ],
    faqs: [
      {
        question: "When is custom development the right choice?",
        answer:
          "It is a strong fit when your website needs unique functionality, tighter performance control, or a user experience that a standard theme cannot support well.",
      },
      {
        question: "Will I be able to manage the website?",
        answer:
          "Yes. Content management can be included where needed, and I will explain the editing workflow before launch.",
      },
      {
        question: "How long does a custom website take?",
        answer:
          "Timing depends on scope and integrations. After discovery, I provide a realistic milestone-based plan rather than an unsupported promise.",
      },
      {
        question: "Can you improve an existing custom website?",
        answer:
          "Often, yes. I first review the current structure and code quality to decide whether focused improvement or a rebuild is the responsible option.",
      },
    ],
    relatedSlugs: [
      "nextjs-frontend-development",
      "business-website-development",
      "website-optimization",
    ],
  },
  {
    slug: "wordpress-development",
    label: "WordPress development",
    heroHeadline:
      "A professional WordPress website your team can manage with confidence.",
    heroDescription:
      "For businesses that want CMS control without sacrificing clarity, speed, responsive quality, or a credible customer experience.",
    problems: [
      "Editing simple content requires a developer or feels unnecessarily difficult.",
      "The site relies on a heavy theme and too many overlapping plugins.",
      "Pages look inconsistent across mobile, tablet, and desktop.",
      "The website does not clearly guide visitors toward an inquiry or next step.",
    ],
    includedDetails: [
      {
        title: "Business website structure",
        description:
          "Clear page hierarchy for services, proof, content, and conversion paths.",
      },
      {
        title: "Elementor or custom theme build",
        description:
          "The editing approach is selected around your budget, team, and performance needs.",
      },
      {
        title: "CMS setup",
        description:
          "Practical content fields and reusable layouts make routine updates easier.",
      },
      {
        title: "Speed & security foundations",
        description:
          "Responsible plugin choices, caching setup, backups, and baseline hardening.",
      },
    ],
    benefits: [
      {
        title: "Simple content control",
        description:
          "Update core pages, articles, and media without rebuilding the website.",
      },
      {
        title: "Professional presentation",
        description:
          "A consistent interface helps your business look established and trustworthy.",
      },
      {
        title: "Responsive by design",
        description:
          "Pages remain clear and usable across the devices your customers actually use.",
      },
      {
        title: "A practical growth base",
        description:
          "Add landing pages, blog content, or integrations as the business develops.",
      },
    ],
    tools: [
      "WordPress",
      "Elementor",
      "PHP",
      "JavaScript",
      "WooCommerce",
      "Cloudflare",
    ],
    faqs: [
      {
        question: "Do you use Elementor or custom themes?",
        answer:
          "Both are options. I recommend the approach based on editing needs, design complexity, performance priorities, and budget.",
      },
      {
        question: "Can you migrate my existing WordPress website?",
        answer:
          "Yes. Migrations can include content, domain, hosting, redirects, and careful checks to reduce disruption.",
      },
      {
        question: "Will the website be secure?",
        answer:
          "I implement sensible baseline security and update practices. No website is risk-free, so ongoing maintenance remains important.",
      },
      {
        question: "Do you provide training after launch?",
        answer:
          "Yes. I provide guidance for the editing tasks your team will handle most often.",
      },
    ],
    relatedSlugs: [
      "business-website-development",
      "website-optimization",
      "shopify-development",
    ],
  },
  {
    slug: "shopify-development",
    label: "Shopify development",
    heroHeadline:
      "A Shopify store that makes products easier to discover, trust, and buy.",
    heroDescription:
      "For eCommerce brands that need a professional storefront with clearer collections, stronger product pages, and a polished mobile buying experience.",
    problems: [
      "Customers struggle to find the right product or understand the differences.",
      "Product pages lack the proof and detail needed to support a purchase.",
      "The mobile storefront feels crowded, slow, or difficult to navigate.",
      "Theme limitations make the brand feel generic or reduce conversion clarity.",
    ],
    includedDetails: [
      {
        title: "Store architecture",
        description:
          "Collections, navigation, filters, and product organization built around shopping behavior.",
      },
      {
        title: "Theme customization",
        description:
          "A polished storefront that reflects the brand without making the theme fragile.",
      },
      {
        title: "Product page improvement",
        description:
          "Clear information hierarchy, benefits, proof, variants, and calls to action.",
      },
      {
        title: "App & conversion setup",
        description:
          "Carefully selected integrations for reviews, email, analytics, and store operations.",
      },
    ],
    benefits: [
      {
        title: "Faster product discovery",
        description:
          "Clear organization helps customers reach relevant products with less effort.",
      },
      {
        title: "More buyer confidence",
        description:
          "Product content and trust signals answer important questions before checkout.",
      },
      {
        title: "Better mobile shopping",
        description:
          "The experience prioritizes the screens where many buying journeys begin.",
      },
      {
        title: "Easier store management",
        description:
          "A sensible Shopify structure supports daily product and order operations.",
      },
    ],
    tools: [
      "Shopify",
      "Liquid",
      "JavaScript",
      "Shopify CLI",
      "Klaviyo",
      "Google Analytics",
    ],
    faqs: [
      {
        question: "Can you customize an existing Shopify theme?",
        answer:
          "Yes. I can improve layouts, sections, product templates, and brand presentation while keeping future theme maintenance in mind.",
      },
      {
        question: "Can you set up products and collections?",
        answer:
          "Yes. The scope can include product organization, collections, navigation, variants, and supporting content.",
      },
      {
        question: "Will you install Shopify apps?",
        answer:
          "When an app solves a real need, yes. I avoid adding apps that create unnecessary cost, overlap, or performance weight.",
      },
      {
        question: "Can you improve a store that is already live?",
        answer:
          "Yes. I can audit the storefront and prioritize improvements to mobile UX, product pages, speed, and conversion paths.",
      },
    ],
    relatedSlugs: [
      "website-optimization",
      "custom-website-development",
      "wordpress-development",
    ],
  },
  {
    slug: "business-website-development",
    label: "Business websites",
    heroHeadline:
      "A business website that explains your value and earns the next conversation.",
    heroDescription:
      "For companies that need a professional online presence with clear service pages, stronger credibility, and focused lead-generation paths.",
    problems: [
      "Visitors cannot quickly understand what the business offers or who it serves.",
      "The current website looks dated and weakens confidence in the company.",
      "Service pages describe activity but do not communicate client value.",
      "Contact forms and calls to action are difficult to find or feel disconnected.",
    ],
    includedDetails: [
      {
        title: "Conversion-led site structure",
        description:
          "Pages and navigation organized around customer questions and business priorities.",
      },
      {
        title: "Service page design",
        description:
          "Clear explanations of the problem, approach, value, proof, and next step.",
      },
      {
        title: "Trust-building presentation",
        description:
          "Professional visuals, credibility signals, and consistent brand application.",
      },
      {
        title: "Lead generation setup",
        description:
          "Focused contact paths, usable forms, analytics foundations, and clear calls to action.",
      },
    ],
    benefits: [
      {
        title: "Clearer positioning",
        description:
          "Visitors understand the offer and relevance without searching through vague copy.",
      },
      {
        title: "Stronger credibility",
        description:
          "A polished, consistent website supports the trust created by your real work.",
      },
      {
        title: "Better-quality inquiries",
        description:
          "Clear service information helps potential clients qualify themselves before contact.",
      },
      {
        title: "A useful sales asset",
        description:
          "Your team can confidently send prospects to pages that support the conversation.",
      },
    ],
    tools: [
      "WordPress",
      "Next.js",
      "Tailwind CSS",
      "Contact Forms",
      "Analytics",
      "Search Console",
    ],
    faqs: [
      {
        question: "What pages does a business website usually need?",
        answer:
          "Most need a focused home page, about page, individual service pages, proof or projects, and a clear contact path. The exact structure follows your sales journey.",
      },
      {
        question: "Can you help organize the content?",
        answer:
          "Yes. I help define page goals and content hierarchy so your message has a clear structure before design begins.",
      },
      {
        question: "Which platform will you use?",
        answer:
          "WordPress and Next.js are common options. I recommend the platform after considering editing needs, features, budget, and long-term ownership.",
      },
      {
        question: "Will the website generate leads immediately?",
        answer:
          "A strong website improves clarity and conversion potential, but lead volume also depends on your offer, traffic, reputation, and marketing activity.",
      },
    ],
    relatedSlugs: [
      "wordpress-development",
      "custom-website-development",
      "website-optimization",
    ],
  },
  {
    slug: "website-optimization",
    label: "Website optimization",
    heroHeadline:
      "Make your existing website faster, clearer, and easier to act on.",
    heroDescription:
      "For websites that need practical improvement across performance, responsive behavior, interface quality, technical structure, and conversion paths.",
    problems: [
      "Pages load slowly and lose attention before the content becomes useful.",
      "Layouts break or become difficult to use on smaller screens.",
      "Visual inconsistency and technical clutter make ongoing updates risky.",
      "Visitors reach important pages but do not continue toward contact or purchase.",
    ],
    includedDetails: [
      {
        title: "Website audit",
        description:
          "A focused review of speed, responsive UI, technical issues, and conversion-critical pages.",
      },
      {
        title: "Performance improvement",
        description:
          "Image, asset, caching, and frontend refinements based on measurable bottlenecks.",
      },
      {
        title: "Layout & usability fixes",
        description:
          "Responsive corrections and interface cleanup where users experience friction.",
      },
      {
        title: "Technical cleanup",
        description:
          "Remove avoidable complexity and improve structure without pretending every site needs a rebuild.",
      },
    ],
    benefits: [
      {
        title: "Faster experience",
        description:
          "Priority pages become more responsive and less frustrating for visitors.",
      },
      {
        title: "More consistent UI",
        description:
          "Cleaner layouts and components make the website easier to understand and maintain.",
      },
      {
        title: "Stronger SEO foundations",
        description:
          "Technical improvements support crawlability, structure, and page experience.",
      },
      {
        title: "Clearer conversion paths",
        description:
          "Calls to action and important journeys become easier to find and complete.",
      },
    ],
    tools: [
      "Lighthouse",
      "PageSpeed Insights",
      "Search Console",
      "Cloudflare",
      "Chrome DevTools",
      "Analytics",
    ],
    faqs: [
      {
        question: "Do you guarantee a specific performance score?",
        answer:
          "No. Scores depend on hosting, platform, third-party scripts, and content. I focus on meaningful improvements and explain remaining constraints.",
      },
      {
        question: "Will optimization change the design?",
        answer:
          "Only where agreed. Some usability and responsive issues require visual adjustment, but the goal is improvement—not an unnecessary redesign.",
      },
      {
        question: "Can every website be optimized without rebuilding?",
        answer:
          "Not always. If the underlying structure is severely limiting, I will explain whether focused fixes or a rebuild offers better long-term value.",
      },
      {
        question: "Can you optimize WordPress and Shopify websites?",
        answer:
          "Yes. The available improvements differ by platform, so the audit identifies what can be changed responsibly.",
      },
    ],
    relatedSlugs: [
      "wordpress-development",
      "shopify-development",
      "nextjs-frontend-development",
    ],
  },
  {
    slug: "nextjs-frontend-development",
    label: "Modern frontend development",
    heroHeadline:
      "A modern frontend built for speed, consistency, and future growth.",
    heroDescription:
      "For brands and product teams that need a custom Next.js experience with TypeScript, reusable components, and a scalable frontend structure.",
    problems: [
      "The current frontend is difficult to maintain or inconsistent across pages.",
      "Performance and rendering limitations are affecting the user experience.",
      "Design implementation lacks reusable patterns and responsive quality.",
      "The team needs a frontend foundation that can support continued product work.",
    ],
    includedDetails: [
      {
        title: "Frontend architecture",
        description:
          "Clear route, component, content, and styling patterns for sustainable delivery.",
      },
      {
        title: "Design system implementation",
        description:
          "Reusable, typed components that preserve visual consistency across the experience.",
      },
      {
        title: "Responsive page development",
        description:
          "Accurate interfaces for mobile, tablet, and desktop with accessible semantics.",
      },
      {
        title: "Performance-conscious delivery",
        description:
          "Thoughtful rendering, image, font, and bundle decisions based on the project context.",
      },
    ],
    benefits: [
      {
        title: "Fast user experience",
        description:
          "Modern rendering and asset practices support responsive, focused interactions.",
      },
      {
        title: "Reusable component system",
        description:
          "Shared patterns reduce inconsistency and make future pages easier to build.",
      },
      {
        title: "Stronger type safety",
        description:
          "TypeScript helps catch interface and data-contract issues earlier in development.",
      },
      {
        title: "Scalable structure",
        description:
          "A deliberate frontend foundation supports new content and features without chaos.",
      },
    ],
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Vercel",
    ],
    faqs: [
      {
        question: "Is Next.js right for every website?",
        answer:
          "No. It is valuable when performance, custom UI, integrations, or frontend scale justify it. Simpler CMS projects may be better served by WordPress or Shopify.",
      },
      {
        question: "Can you work from an existing Figma design?",
        answer:
          "Yes. I can translate an established design system into responsive, reusable frontend components while preserving its hierarchy and details.",
      },
      {
        question: "Can the frontend connect to an existing backend?",
        answer:
          "Yes. I can integrate documented APIs and existing content or commerce platforms as part of an agreed scope.",
      },
      {
        question: "Will the project use reusable components?",
        answer:
          "Yes. Reuse is planned around real interface patterns so the component system remains useful rather than artificially fragmented.",
      },
    ],
    relatedSlugs: [
      "custom-website-development",
      "business-website-development",
      "website-optimization",
    ],
  },
];

export function getServiceDetailContent(slug: string) {
  return serviceDetailContent.find((service) => service.slug === slug);
}
