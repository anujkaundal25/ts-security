import { nav, siteUrl } from "@/lib/data";

export default function sitemap() {
  return nav.map(({ href }) => ({ url: siteUrl + href }));
}
