import { SITE_URL } from '@/lib/seo';

export default function robots() {
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/moi', '/verifier-email'] }], sitemap: `${SITE_URL}/sitemap.xml` };
}
