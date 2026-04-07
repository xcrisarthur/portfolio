import { siteConfig, skills, experiences, achievements, runningEvents } from "@/data/content";
import { getSiteUrl } from "@/lib/site";

/**
 * Plain-text summary for AI/LLM crawlers (llms.txt convention).
 * https://llmstxt.org/
 */
export function GET() {
  const base = getSiteUrl();
  const skillLine = skills.map((s) => s.name).join(", ");

  const experienceLines = experiences
    .map(
      (exp) =>
        `### ${exp.role} — ${exp.company} (${exp.period})\n${exp.description}`
    )
    .join("\n\n");

  const achievementLines = achievements
    .map((ach) => `### ${ach.title} (${ach.year})\n${ach.description}`)
    .join("\n\n");

  const hobbyLines = runningEvents
    .map(
      (h) =>
        `### ${h.name} — ${h.distance} (${h.date})\n${h.description}${h.result ? `\nHasil: ${h.result}` : ""}`
    )
    .join("\n\n");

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

## Pengalaman Kerja & Magang
${experienceLines}

## Prestasi dan Sertifikasi
${achievementLines}

## Hobi & Aktivitas
${hobbyLines}

## Keahlian & Topik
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
