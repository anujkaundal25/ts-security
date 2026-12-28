import Link from "next/link";
import {tel} from "@/lib/data";
export default function CTA(){return <section className="sec bg-navy text-white text-center"><div className="wrap"><h2>Looking for Professional Security Services?</h2><p>Let TS Security protect what matters most to you.</p><div className="mt-6 flex justify-center gap-4"><Link className="btn" href="/contact">Contact Us</Link><a className="btn alt" href={tel}>Call Now</a></div></div></section>}
