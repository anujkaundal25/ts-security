import { services, siteUrl } from "@/lib/data";

const pages = [
  "/",
  "/about",
  "/why-ts-security",
  "/services-2",
  ...services.map(({ id }) => `/services/${id}`),
  "/gallery-2",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap() {
  return pages.map((page) => ({ url: siteUrl + page }));
}
