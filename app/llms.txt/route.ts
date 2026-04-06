import { siteConfig, skills } from "@/data/content";
import { getSiteUrl } from "@/lib/site";

/**
 * Plain-text summary for AI/LLM crawlers (llms.txt convention).
 * https://llmstxt.org/
 */
export function GET() {
  const base = getSiteUrl();
  const skillLine = skills.map((s) => s.name).join(", ");

  const body = `# ${siteConfig.name}

> ${siteConfig.title} — ${siteConfig.company}. ${siteConfig.tagline}

## Ringkasan
${siteConfig.bio}

## Kontak
- Email: ${siteConfig.email}
- Telepon: ${siteConfig.phone}
- Lokasi: ${siteConfig.location}
- LinkedIn: ${siteConfig.linkedin}
- Instagram: ${siteConfig.instagram}

## Keahlian & topik
${skillLine}

## Situs
- URL utama: ${base}
- Sitemap: ${base}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
