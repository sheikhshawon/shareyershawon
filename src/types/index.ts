export type SiteConfig = {
  name: string;
  description: string;
  url: string;
  navigation: {
    label: string;
    href: string;
  }[];
  socialLinks: {
    label: string;
    href: string;
  }[];
};
