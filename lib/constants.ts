/** Site-wide brand and navigation constants (non-CMS). */

export const SITE = {
  name: "Kitosha Interiors",
  tagline: "Complete furniture packages for spaces that perform.",
  description:
    "Futuristic interiors and furniture packages for hotels, cabins, hospitals, schools, and commercial offices across India.",
  email: "sales@kitosha.in",
  phone: "+91 98765 43210",
  /** Digits only for wa.me links. */
  whatsapp: "919876543210",
  location: "India",
  gstRate: 0.18,
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { href: "/#categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_LINKS = {
  explore: [
    { href: "/category/hotel-rooms", label: "Hotel Rooms" },
    { href: "/category/cabins", label: "Cabins" },
    { href: "/category/hospitals", label: "Hospitals" },
    { href: "/category/schools", label: "Schools" },
    { href: "/category/offices", label: "Offices" },
  ],
  company: [
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/#start-project", label: "Send Enquiry" },
  ],
} as const;
