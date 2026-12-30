// Edit all company details here
export const site = {
  phone: "+91 95570 80426",
  phone2: "+91 87555 50601",
  whatsapp: "+91 95570 80426",
  email: "tssecurityservicesddn@gmail.com",
  address: "274, Shubhash Nagar, Mohbewala Main Chowk, Dehradun, Uttarakhand 248002",
  hours: "",
  mapQuery: "Mohabbewala, Dehradun, Uttarakhand 248002",
  logo: "/logo/ts-security-logo.webp",
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Call and WhatsApp links; they open the Contact page until numbers are set
export const tel = site.phone ? `tel:${site.phone.replace(/\s/g, "")}` : "/contact";
export const tel2 = `tel:${site.phone2.replace(/\s/g, "")}`;
export const wa = site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}` : "/contact";

// Office address on Google Maps
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;

// Numbers in the hero
export const stats = [
  { label: "Years of Experience", value: "10+" },
  { label: "Trained Security Personnel", value: "100+" },
  { label: "Clients Served", value: "1,000+" },
  { label: "Security Support", value: "24/7" },
];

// Each service has its own page: app/services/<id>/page.jsx
// photo: larger picture for the service pages; top and height move a tall photo inside its frame
export const services = [
  {
    id: "security-guards",
    title: "Security Guards & Gunman Services",
    text: "Uniformed guards and gunmen for day and night duty.",
    duties: ["Gate duty", "Patrolling", "Visitor records"],
    image: "/images/real/card-guards.webp",
    alt: "TS Security guards and gunmen standing outside a house",
    photo: {
      src: "/images/real/armed-guards.webp",
      alt: "Six TS Security guards and gunmen standing outside a house",
      top: -20,
      height: 470,
    },
  },
  {
    id: "personal-security",
    title: "Personal Security & Bouncer Services",
    text: "Personal protection and composed bouncers for venues and events.",
    duties: ["Entry checks", "Close escort", "Conflict de-escalation"],
    image: "/images/real/card-bouncers.webp",
    alt: "TS Security bouncers at a decorated wedding entrance",
    photo: {
      src: "/images/real/wide-bouncers.webp",
      alt: "TS Security bouncers at a decorated wedding entrance",
    },
  },
  {
    id: "pso",
    title: "PSO & Personal Assistants",
    text: "Dedicated personal security officers and assistants for individuals.",
    duties: ["Personal escort", "Travel support", "Day-to-day assistance"],
    image: "/images/real/card-pso.webp",
    alt: "Four TS Security officers outside a hotel",
    photo: {
      src: "/images/real/wide-hotel.webp",
      alt: "Four TS Security officers outside a hotel",
    },
  },
];

// Sample text from the design: replace with real client reviews before going live
export const testimonials = [
  {
    name: "Rajiv Mehra",
    role: "Event Organizer",
    quote:
      "Highly professional and reliable team. TS Security has managed our events seamlessly and always ensures complete safety.",
  },
  {
    name: "Neha Sharma",
    role: "Business Owner",
    quote:
      "Their security personnel are well-trained, disciplined and supportive. A trusted partner for our business premises.",
  },
  {
    name: "Amit Verma",
    role: "Residential Client",
    quote:
      "Excellent service and quick support whenever needed. We feel completely secure with TS Security.",
  },
];

// Shown on the home page and in the enquiry form
export const industries = [
  "Events & Concerts",
  "Nightclubs & Venues",
  "Offices & Businesses",
  "Residential Properties",
  "VIPs & Individuals",
  "Private Functions",
];

export const faqs = [
  {
    question: "What security services do you provide?",
    answer:
      "We provide security guards and gunmen, personal security and bouncers, and PSOs and personal assistants.",
  },
  {
    question: "Who can hire TS Security?",
    answer:
      "Event organizers, businesses, nightclubs and venues, residential properties and individuals.",
  },
  {
    question: "Do you provide security at night?",
    answer: "Yes. Our guards work day and night duty, and our support is available 24/7.",
  },
  {
    question: "How do you decide how many guards I need?",
    answer:
      "We look at your venue, the expected crowd and the risks, then plan the numbers and roles to suit.",
  },
  {
    question: "Can I hire bouncers for a private event?",
    answer:
      "Yes. Our bouncers handle entry checks, close escort and conflict de-escalation at venues and events.",
  },
  {
    question: "How do I get a quote?",
    answer:
      "Call us or fill in the enquiry form below with your requirement and location, and our team will contact you.",
  },
];

export const gallery = [
  {
    category: "Bouncers",
    src: "/images/real/wedding-team.webp",
    alt: "TS Security bouncers at a wedding entrance decorated with flowers",
  },
  {
    category: "Security Guards",
    src: "/images/real/armed-guards.webp",
    alt: "Six TS Security guards and gunmen outside a house",
  },
  {
    category: "Events",
    src: "/images/real/stadium-team.webp",
    alt: "TS Security team with arms crossed on a stadium field",
  },
  {
    category: "Corporate Security",
    src: "/images/real/hotel-team.webp",
    alt: "Four TS Security officers outside a hotel",
  },
  {
    category: "Events",
    src: "/images/real/stadium-line-up.webp",
    alt: "TS Security team lined up on a stadium field",
  },
  {
    category: "Security Guards",
    src: "/images/real/women-team.webp",
    alt: "Women of the TS Security team in black uniform",
  },
];

// Header and footer links (the footer also lists the gallery)
export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Why TS Security", href: "/why-ts-security" },
  { label: "Services", href: "/services" },
  { label: "Bouncers", href: "/bouncers" },
  { label: "Contact", href: "/contact" },
];

// Is this menu link the current page? "Services" is also current on every service page
export function isActive(href, pathname) {
  return pathname === href || (href === "/services" && pathname.startsWith("/services"));
}
