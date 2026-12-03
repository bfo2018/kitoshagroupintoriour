import type {
  ClientLogo,
  FeaturedProject,
  HowItWorksStep,
  StatCounter,
  Testimonial,
} from "@/types/home";

export const mockHowItWorks: HowItWorksStep[] = [
  {
    id: "choose",
    number: "01",
    title: "Choose",
    description:
      "Pick a category — hotel rooms, cabins, hospitals, schools, or commercial offices — and browse fixed packages.",
  },
  {
    id: "explore",
    number: "02",
    title: "Explore in 3D",
    description:
      "Walk every design in an interactive 3D preview. On mobile, open AR and place the room in your space.",
  },
  {
    id: "quote",
    number: "03",
    title: "Get Instant Quote",
    description:
      "See transparent INR pricing ex-GST, with GST broken out clearly — no hidden line items.",
  },
  {
    id: "talk",
    number: "04",
    title: "Talk to Team",
    description:
      "Send an enquiry and our sales team responds with timelines, quantity options, and next steps.",
  },
];

export const mockFeaturedProjects: FeaturedProject[] = [
  {
    id: "proj-jaipur-boutique",
    title: "Noir Suites · Jaipur",
    location: "Rajasthan",
    categorySlug: "hotel-rooms",
    summary: "48 boutique keys refreshed with a champagne-metal package.",
    beforeLabel: "Shell",
    afterLabel: "Furnished",
    beforeTone: "linear-gradient(145deg, #1a1a1c 0%, #2a2622 100%)",
    afterTone:
      "linear-gradient(145deg, #1c1814 0%, #3d3226 45%, #c8a96a33 100%)",
    afterImage: "/images/projects/jaipur-after.jpg",
    span: "large",
  },
  {
    id: "proj-lonavala-cabins",
    title: "Cedar Cabins · Lonavala",
    location: "Maharashtra",
    categorySlug: "cabins",
    summary: "12 resort cabins with warm timber packages.",
    beforeLabel: "Bare",
    afterLabel: "Turnkey",
    beforeTone: "linear-gradient(160deg, #121410 0%, #1e2418 100%)",
    afterTone:
      "linear-gradient(160deg, #141810 0%, #2c3a24 50%, #b8733333 100%)",
    afterImage: "/images/projects/lonavala-after.jpg",
    span: "medium",
  },
  {
    id: "proj-pune-wing",
    title: "Care Wing · Pune",
    location: "Maharashtra",
    categorySlug: "hospitals",
    summary: "Patient rooms designed for hygiene and calm.",
    beforeLabel: "Empty bay",
    afterLabel: "Clinical fit-out",
    beforeTone: "linear-gradient(150deg, #141618 0%, #1c2228 100%)",
    afterTone:
      "linear-gradient(150deg, #161a1e 0%, #243038 55%, #f5f2ec22 100%)",
    afterImage: "/images/projects/pune-after.jpg",
    span: "tall",
  },
  {
    id: "proj-bengaluru-hq",
    title: "Atelier HQ · Bengaluru",
    location: "Karnataka",
    categorySlug: "offices",
    summary: "Open-plan floor for a 90-seat product studio.",
    beforeLabel: "Core & shell",
    afterLabel: "Live workspace",
    beforeTone: "linear-gradient(135deg, #101012 0%, #1a1a20 100%)",
    afterTone:
      "linear-gradient(135deg, #12141a 0%, #2a2430 50%, #c8a96a28 100%)",
    afterImage: "/images/projects/bengaluru-after.jpg",
    span: "medium",
  },
];

export const mockStats: StatCounter[] = [
  {
    id: "projects",
    label: "Projects delivered",
    value: 240,
    suffix: "+",
  },
  {
    id: "rooms",
    label: "Rooms furnished",
    value: 18500,
    suffix: "+",
  },
  {
    id: "years",
    label: "Years crafting spaces",
    value: 12,
  },
];

export const mockTestimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "We rolled out 120 keys in under a quarter. Pricing was fixed, the 3D previews sold the board, and installation tracked to plan.",
    name: "Ananya Mehta",
    role: "VP Hospitality",
    company: "Meridian Hotels",
  },
  {
    id: "t2",
    quote:
      "Cabin packages arrived as a complete system — furniture, lighting, finishes. Guests notice the cohesion immediately.",
    name: "Rohan Desai",
    role: "Founder",
    company: "Hill & Cedar Resorts",
  },
  {
    id: "t3",
    quote:
      "Clinical durability without looking institutional. Procurement loved the GST-clear quotes; nursing loved the rooms.",
    name: "Dr. Kavita Shah",
    role: "Facilities Director",
    company: "Aster Care Network",
  },
];

export const mockClientLogos: ClientLogo[] = [
  { id: "c1", name: "Meridian" },
  { id: "c2", name: "Hill & Cedar" },
  { id: "c3", name: "Aster Care" },
  { id: "c4", name: "Nova Schools" },
  { id: "c5", name: "Lumen Labs" },
  { id: "c6", name: "Orbit Stays" },
  { id: "c7", name: "Pinnacle Offices" },
  { id: "c8", name: "Saffron Inns" },
];
