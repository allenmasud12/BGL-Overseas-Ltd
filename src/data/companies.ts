export type Company = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  href: string;
  logo: string;
  external?: boolean;
  accent?: string;
  featured?: boolean;
};

export const companies: Company[] = [
  {
    slug: "bgl-overseas",
    name: "BGL Overseas Ltd.",
    tagline: "Govt. Approved Recruiting License RL-2017",
    summary:
      "Trusted BMET-licensed recruiting agency connecting Bangladeshi talent with careers across the Middle East and Asia.",
    href: "/companies/bgl-overseas",
    logo: "/images/logos/bgl-overseas.png",
    featured: true,
  },
  {
    slug: "ar-brothers",
    name: "AR Brothers Limited",
    tagline: "Local manpower supply",
    summary:
      "Government-approved local manpower supply company supporting domestic staffing needs across Bangladesh.",
    href: "https://arbrotherslimited.com/",
    logo: "/images/logos/ar-brothers.png",
    external: true,
  },
  {
    slug: "ar-international",
    name: "AR International",
    tagline: "Foundation for a brighter future",
    summary:
      "A foundation-focused brand dedicated to opportunity, development, and long-term community impact.",
    href: "/companies/ar-international",
    logo: "/images/logos/ar-international.png",
  },
  {
    slug: "study-way",
    name: "Study Way",
    tagline: "Achieve your dream with us",
    summary:
      "Government-authenticated higher study services helping students pursue education abroad with clarity and care.",
    href: "https://a1studyway.com/",
    logo: "/images/logos/study-way.png",
    external: true,
  },
  {
    slug: "dhaka-travels",
    name: "Dhaka Travels & Traders",
    tagline: "Govt. approved travel agency",
    summary:
      "ATAB and IATA-aligned travel services for ticketing, journeys, and trusted travel support.",
    href: "/companies/dhaka-travels",
    logo: "/images/logos/dhaka-travels.png",
  },
  {
    slug: "ecommerce",
    name: "eCommerce",
    tagline: "Group digital venture",
    summary:
      "An emerging eCommerce venture within the BGL group — building digital commerce capabilities for the future.",
    href: "/companies/ecommerce",
    logo: "/images/logos/ecommerce.png",
  },
  {
    slug: "mycity",
    name: "MyCity",
    tagline: "Group lifestyle brand",
    summary:
      "A sister brand in the BGL group ecosystem, extending the group’s presence beyond recruitment and travel.",
    href: "https://mycitybdweb.netlify.app/",
    logo: "/images/logos/mycity.png",
    external: true,
  },
];

export function getCompany(slug: string) {
  return companies.find((c) => c.slug === slug);
}

export const badges = [
  { name: "ATAB", src: "/images/badges/atab.png" },
  { name: "IATA", src: "/images/badges/iata.png" },
  { name: "BAIRA", src: "/images/badges/baira.png" },
];
