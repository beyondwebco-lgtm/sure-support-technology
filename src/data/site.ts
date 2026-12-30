export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  industry: string;
  experience: string;
  siteUrl: string;
  description: string;
  extendedDescription: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    full: string;
    mapsQueryUrl: string;
    mapsEmbedUrl: string;
  };
  contact: {
    /** Digits only with country code (e.g., "9198XXXXXXXX"). */
    whatsappNumber: string | null;
    /** Official WhatsApp Group invite URL. Leave null until confirmed. */
    whatsappGroupUrl: string | null;
    /** Display phone number (e.g., "+91 98XXX XXXXX"). Leave null until confirmed. */
    phoneDisplay: string | null;
    /** Official email address. Leave null until confirmed. */
    email: string | null;
    /** Official office hours string. Leave null until confirmed. */
    officeHours: string | null;
  };
  socialLinks: {
    linkedin: string | null;
    instagram: string | null;
    youtube: string | null;
    facebook: string | null;
  };
  navLinks: NavItem[];
  keywords: string[];
}

export const siteConfig: SiteConfig = {
  name: "SureSupport Technology",
  shortName: "SureSupport",
  industry: "IT Training & Placement Services",
  experience: "10+ Years of Experience",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://suresupporttechnology.com",
  description:
    "SureSupport Technology provides industry-oriented IT training and placement assistance, helping aspiring professionals develop practical technical skills in application support, Linux, SQL and enterprise IT operations.",
  extendedDescription:
    "Our training programs are designed to bridge the gap between theoretical knowledge and real-world IT industry requirements.",
  address: {
    line1: "C Wing, ShivTriveni Galleria, 504, Near Navbharat Press",
    line2: "Sector 8, Sanpada",
    city: "Navi Mumbai",
    state: "Maharashtra",
    postalCode: "400705",
    country: "India",
    full: "C Wing, ShivTriveni Galleria, 504, Near Navbharat Press, Sector 8, Sanpada, Navi Mumbai, Maharashtra – 400705.",
    mapsQueryUrl:
      "https://www.google.com/maps/place/SureSupport+Technology/@19.0602084,73.0056827,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7c1ed14fdbec5:0xe1caeee502d56d3a!8m2!3d19.0602085!4d73.0105483!16s%2Fg%2F11xv8947p7!18m1!1e1?entry=tts&g_ep=EgoyMDI2MTIxNi4wIOC7DCoASAFQAw%3D%3D&skid=ade0619b-acfb-4b12-b562-d48543ffb75f",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=SureSupport%20Technology@19.0602085,73.0105483&t=&z=17&ie=UTF8&iwloc=&output=embed",
  },
  contact: {
    whatsappNumber: "917678020119",
    whatsappGroupUrl: "https://chat.whatsapp.com/Bxo4gvVjOLC04dzPv02IJY?mode=gi_t",
    phoneDisplay: "+91 76780 20119",
    email: "technologypvtltds@gmail.com",
    officeHours: null,
  },
  socialLinks: {
    linkedin: null,
    instagram: null,
    youtube: null,
    facebook: null,
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Teaching & Interviews", href: "/teaching-interviews" },
    { label: "About Us", href: "/about" },
    { label: "Training Programs", href: "/training-programs" },
    { label: "Curriculum", href: "/curriculum" },
    { label: "Reviews", href: "/reviews" },
    { label: "Contact Us", href: "/contact" },
  ],
  keywords: [
    "Application Support Training in Navi Mumbai",
    "Java Application Support Training in Mumbai",
    "Linux Training in Navi Mumbai",
    "SQL Training in Navi Mumbai",
    "IT Training and Placement Services in Mumbai",
    "Application Support Course in Sanpada",
    "SureSupport Technology",
    "Enterprise IT Operations Training",
    "ITIL & Service Management Training",
  ],
};

export function buildWhatsAppUrl(message: string): string | null {
  if (!siteConfig.contact.whatsappNumber) return null;
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
