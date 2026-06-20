import type { SiteConfig } from "@/types";

import { siteContentConfig } from "@/content/site-config";
import { socialLinksContent } from "@/content/social-links";

export const siteConfig: SiteConfig = {
  ...siteContentConfig,
  socialLinks: socialLinksContent.map(({ label, href }) => ({ label, href })),
};
