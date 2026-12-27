import type { Metadata } from "next";

export const SITE_URL = "https://goodasgoldtech.com";
export const SITE_NAME = "Good As Gold Cyber Technologies Inc.";
export const SITE_SHORT_NAME = "Good As Gold";
export const SITE_DESCRIPTION =
  "Good As Gold builds production AI and LLM systems, cybersecurity programs, custom software, and data platforms, with engineering teams delivered worldwide.";
export const OG_IMAGE_PATH = "/images/og-image.png";
export const OG_IMAGE_ALT =
  "Good As Gold Cyber Technologies Inc. — Enterprise AI, Cybersecurity, Custom Software Engineering & Data";

type PageSeoConfig = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  absoluteTitle?: boolean;
  noIndex?: boolean;
};

const defaultKeywords = [
  "Good As Gold Cyber Technologies Inc.",
  "Good As Gold Cyber Tech Inc.",
  "Good As Gold Cyber Technologies",
  "enterprise AI solutions",
  "LLM development",
  "cybersecurity services",
  "custom software engineering",
  "data engineering and analytics",
  "IT staff augmentation",
  "digital transformation consulting",
];

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  absoluteTitle = false,
  noIndex = false,
}: PageSeoConfig): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const mergedKeywords = Array.from(new Set([...keywords, ...defaultKeywords]));

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: OG_IMAGE_PATH,
          width: 1200,
          height: 630,
          alt: socialTitle,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [
        {
          url: OG_IMAGE_PATH,
          alt: socialTitle,
        },
      ],
    },
    robots: noIndex
      ? {
          index: false,
          follow: true,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

export function buildOrganizationGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: ["Good As Gold Cyber Tech Inc.", SITE_SHORT_NAME],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: `${SITE_URL}/images/good-as-gold-logo-card.png`,
          contentUrl: `${SITE_URL}/images/good-as-gold-logo-card.png`,
          width: 800,
          height: 360,
          caption: SITE_NAME,
        },
        image: [
          `${SITE_URL}/images/good-as-gold-logo-card.png`,
          `${SITE_URL}/images/good-as-gold-logo.png`,
          `${SITE_URL}/icon-512.png`,
        ],
        description:
          "Good As Gold Cyber Technologies Inc. delivers AI and LLM engineering, cybersecurity architecture, custom software development, data analytics, and global IT staff augmentation.",
        email: "clients@goodasgoldtech.com",
        founder: {
          "@type": "Person",
          "@id": `${SITE_URL}/#founder`,
          name: "Sahil Raj Malla",
          jobTitle: "Founder & CEO",
          url: `${SITE_URL}/leadership`,
          image: `${SITE_URL}/images/leadership/sahil-raj-malla.jpg`,
        },
        address: [
          {
            "@type": "PostalAddress",
            streetAddress: "425 East 53rd Street",
            addressLocality: "New York",
            addressRegion: "NY",
            postalCode: "10022",
            addressCountry: "US",
          },
          {
            "@type": "PostalAddress",
            streetAddress: "Gyaneshwor",
            addressLocality: "Kathmandu",
            addressCountry: "NP",
          },
        ],
        areaServed: ["Americas", "Europe", "Australia", "Middle East", "Asia-Pacific"],
        knowsAbout: [
          "Artificial Intelligence",
          "Large Language Models",
          "AI Agents",
          "Cybersecurity",
          "Zero-Trust Security Architecture",
          "Custom Software Engineering",
          "Data Engineering and Analytics",
          "IT Staff Augmentation",
          "Cloud and Digital Transformation",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: "clients@goodasgoldtech.com",
            availableLanguage: ["English"],
          },
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: "partnership@goodasgoldtech.com",
            availableLanguage: ["English"],
          },
          {
            "@type": "ContactPoint",
            contactType: "recruitment",
            email: "careers@goodasgoldtech.com",
            availableLanguage: ["English"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: SITE_SHORT_NAME,
        description: SITE_DESCRIPTION,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en-US",
      },
    ],
  };
}

export function buildWebPageSchema({
  name,
  description,
  path,
  type = "WebPage",
}: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}) {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
    inLanguage: "en-US",
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export type FaqItem = {
  question: string;
  answer: string;
};

export function buildFaqPageSchema(faqs: FaqItem[], path: string) {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
  serviceType,
  capabilities = [],
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  capabilities?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: ["Americas", "Europe", "Australia", "Middle East", "Asia-Pacific"],
    ...(capabilities.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${name} Capabilities`,
            itemListElement: capabilities.map((cap) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: cap,
              },
            })),
          },
        }
      : {}),
  };
}
