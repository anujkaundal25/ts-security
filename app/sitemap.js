import { services, siteUrl } from "@/lib/data";

const pages = [
  "/",
  "/about",
  "/why-ts-security",
  "/services",
  ...services.map(({ id }) => `/services/${id}`),
  "/bouncers",
  "/gallery",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap() {
  return pages.map((page) => ({ url: siteUrl + page }));
}
