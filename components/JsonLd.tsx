import { siteConfig, skills } from "@/data/content";
import { getSiteUrl } from "@/lib/site";

export function JsonLd() {
  const base = getSiteUrl();
  const personId = `${base}/#person`;
  const websiteId = `${base}/#website`;
  const knowsAbout = skills.map((s) => s.name);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: base,
        name: `${siteConfig.name} — Portofolio`,
        alternateName: siteConfig.tagline,
        description: `${siteConfig.title} di ${siteConfig.company}. ${siteConfig.tagline}.`,
        inLanguage: "id-ID",
        isAccessibleForFree: true,
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        jobTitle: siteConfig.title,
        description: siteConfig.bio,
        url: base,
        image: siteConfig.profileImage.startsWith("http")
          ? siteConfig.profileImage
          : `${base}${siteConfig.profileImage.startsWith("/") ? "" : "/"}${siteConfig.profileImage}`,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.location,
          addressCountry: "ID",
        },
        sameAs: [siteConfig.instagram, siteConfig.linkedin].filter(Boolean),
        worksFor: {
          "@type": "Organization",
          name: siteConfig.company,
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Universitas Kristen Maranatha",
        },
        knowsAbout,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
