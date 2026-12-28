import Link from "next/link";
import Image from "next/image";
import {nav,services,site,wa,tel} from "@/lib/data";
export default function Footer(){return <footer className="bg-navy text-white border-t-4 border-gold pt-14 pb-6"><div className="wrap grid gap-8 md:grid-cols-4">
<div><Image src={site.logo} alt="TS Security" width={112} height={112} className="h-28 w-28 mb-3 rounded-sm bg-white p-2"/><p>Bouncers and security services for events, businesses and homes.</p><a href={wa} className="btn mt-4">WhatsApp us</a></div>
<div><h3 className="text-gold mb-3">Quick links</h3>{nav.map(([n,h])=><Link key={h} href={h} className="block">{n}</Link>)}</div>
<div><h3 className="text-gold mb-3">Services</h3>{services.map(s=><Link key={s.id} href={`/services#${s.id}`} className="block text-sm">{s.title}</Link>)}</div>
<div><h3 className="text-gold mb-3">Contact</h3><a href={tel} className="block">{site.phone||"[Your Phone Number]"}</a><p>{site.email||"[Your Email Address]"}</p><p>{site.address||"[Your Office Address]"}</p>
<div className="flex gap-3 mt-3">{Object.entries(site.social).map(([n,u])=>u?<a key={n} href={u} className="text-gold">{n}</a>:null)}</div></div></div>
<p className="wrap mt-10 text-sm">© 2026 TS Security. All Rights Reserved.</p></footer>}
