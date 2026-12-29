import { siteConfig } from "@/data/site";

export function StructuredData() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.designation,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: [
      {
        "@type": "City",
        name: "Navi Mumbai",
      },
      {
        "@type": "City",
        name: "Mumbai",
      },
    ],
    ...(siteConfig.contact.phoneDisplay
      ? { telephone: siteConfig.contact.phoneDisplay }
      : {}),
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "IT Training Programs",
      itemListElement: [
        {
          "@type": "Course",
          name: "Java Application Support Training",
          description:
            "Develop skills required to understand, monitor and troubleshoot Java-based enterprise applications, analyze application logs and understand production support environments.",
          provider: {
            "@type": "EducationalOrganization",
            name: siteConfig.name,
          },
        },
        {
          "@type": "Course",
          name: "Application Support Training",
          description:
            "Learn application monitoring, incident management, troubleshooting, ticketing systems, service management and enterprise application support responsibilities.",
          provider: {
            "@type": "EducationalOrganization",
            name: siteConfig.name,
          },
        },
        {
          "@type": "Course",
          name: "Complete Linux Training",
          description:
            "Gain practical knowledge of Linux commands, file management, permissions, shell scripting, system monitoring and resource management.",
          provider: {
            "@type": "EducationalOrganization",
            name: siteConfig.name,
          },
        },
        {
          "@type": "Course",
          name: "SQL Training",
          description:
            "Develop foundational and advanced database skills, including SQL queries, PL/SQL, stored procedures, indexes and views.",
          provider: {
            "@type": "EducationalOrganization",
            name: siteConfig.name,
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
    />
  );
}
