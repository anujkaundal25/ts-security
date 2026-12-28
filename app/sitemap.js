import { siteUrl } from "@/lib/data";

const pages = [
  "/",
  "/about-2",
  "/why-ts-security-2",
  "/services-2",
  "/gallery-2",
  "/contact-2",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap() {
  return pages.map((page) => ({ url: siteUrl + page }));
}
