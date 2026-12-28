import {nav} from "@/lib/data";
export default function sitemap(){const b=process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000";return nav.map(([,p])=>({url:b+p}))}
