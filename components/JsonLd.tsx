import { siteConfig, skills, experiences, achievements } from "@/data/content";
import { getSiteUrl } from "@/lib/site";

export function JsonLd() {
  const base = getSiteUrl();
  const personId = `${base}/#person`;
  const websiteId = `${base}/#website`;
  const knowsAbout = skills.map((s) => s.name);

  const resolveImg = (src: string) =>
    src.startsWith("http") ? src : `${base}${src.startsWith("/") ? "" : "/"}${src}`;

  const profileImg = resolveImg(siteConfig.profileImage);

  const occupationEntries = experiences.map((exp) => ({
    "@type": "Role",
    "@id": `${base}/#experience-${exp.id}`,
    roleName: exp.role,
    startDate: exp.period.split("–")[0]?.trim(),
    ...(exp.period.toLowerCase().includes("sekarang")
      ? {}
      : { endDate: exp.period.split("–")[1]?.trim() }),
    description: exp.description,
    memberOf: {
      "@type": "Organization",
      name: exp.company,
    },
    ...(exp.images?.length
      ? { image: exp.images.map(resolveImg) }
      : {}),
  }));

  const achievementEntries = achievements.map((ach) => ({
    "@type": "CreativeWork",
    "@id": `${base}/#achievement-${ach.id}`,
    name: ach.title,
    description: ach.description,
    dateCreated: ach.year.split("–")[0]?.trim(),
    ...(ach.images?.length
      ? { image: ach.images.map(resolveImg) }
      : {}),
    creator: { "@id": personId },
  }));

  const credentialEntries = achievements
    .filter((a) => a.title.toLowerCase().includes("certified") || a.title.toLowerCase().includes("sertifikasi"))
    .map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      "@id": `${base}/#credential-${cert.id}`,
      name: cert.title,
      description: cert.description,
      dateCreated: cert.year.split("–")[0]?.trim(),
      credentialCategory: "certification",
      recognizedBy: { "@type": "Organization", name: "MikroTik" },
    }));

  const breadcrumbs = {
    "@type": "BreadcrumbList",
    "@id": `${base}/#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: base },
      { "@type": "ListItem", position: 2, name: "Tentang", item: `${base}/#about` },
      { "@type": "ListItem", position: 3, name: "Pengalaman", item: `${base}/#experience` },
      { "@type": "ListItem", position: 4, name: "Prestasi", item: `${base}/#achievements` },
      { "@type": "ListItem", position: 5, name: "Hobi", item: `${base}/#running` },
      { "@type": "ListItem", position: 6, name: "Kompetensi", item: `${base}/#skills` },
      { "@type": "ListItem", position: 7, name: "Kontak", item: `${base}/#contact` },
    ],
  };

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
        jobTitle: "Staff IT — Programmer, Network Engineer, & Technical Support",
        description: siteConfig.bio,
        url: base,
        image: profileImg,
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
          name: "PT Massindo Karya Prima",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Universitas Kristen Maranatha",
        },
        knowsAbout,
        hasOccupation: occupationEntries,
        hasCredential: credentialEntries,
      },
      breadcrumbs,
      ...achievementEntries,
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
