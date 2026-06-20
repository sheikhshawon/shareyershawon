export type ContentLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ContentImage = {
  src: string;
  alt: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  description: string;
  stats: {
    value: string;
    label: string;
  }[];
  actions: ContentLink[];
  image: ContentImage;
  sourceUrl: string;
};

export type AboutContent = {
  eyebrow: string;
  title: string;
  description: string[];
  stats: {
    value: string;
    label: string;
  }[];
  experience: {
    role: string;
    organization: string;
    period: string;
  }[];
  education: {
    degree: string;
    institution: string;
    period: string;
  }[];
  skills: {
    name: string;
    level: number;
  }[];
  actions: ContentLink[];
  sourceUrl: string;
};

export type ServiceContent = {
  number: string;
  title: string;
  slug: string;
  summary: string;
  href: string;
  detail: {
    title: string;
    description: string[];
    process: {
      title: string;
      description: string;
    }[];
    included: string[];
  };
  sourceUrl: string;
};

export type ServiceDetailPageContent = {
  slug: string;
  label: string;
  heroHeadline: string;
  heroDescription: string;
  problems: string[];
  includedDetails: {
    title: string;
    description: string;
  }[];
  benefits: {
    title: string;
    description: string;
  }[];
  tools: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedSlugs: string[];
};

export type ProjectContent = {
  title: string;
  slug: string;
  category: string[];
  summary: string;
  techStack: string[];
  result: string;
  featured: boolean;
  href: string;
  image?: ContentImage;
  sourceUrl: string;
};

export type TestimonialContent = {
  name: string;
  role: string;
  quote: string;
  avatar?: ContentImage;
  sourceUrl: string;
};

export type ContactContent = {
  eyebrow: string;
  title: string;
  description: string;
  details: {
    label: string;
    value: string;
    href?: string;
  }[];
  actions: ContentLink[];
  sourceUrl: string;
};

export type SocialLinkContent = ContentLink & {
  platform: string;
};

export type SiteContentConfig = {
  name: string;
  description: string;
  url: string;
  navigation: ContentLink[];
  cta: ContentLink;
};
