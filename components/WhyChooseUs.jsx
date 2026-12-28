import {ShieldCheck} from "lucide-react";
const items=["Experienced Security Professionals","Trained & Disciplined Personnel","24/7 Security Assistance","Professional Event Management","Customized Security Solutions","Client-Focused Approach"];
export default function WhyChooseUs(){return <section className="sec bg-navy text-white"><div className="wrap"><h2>Why Choose TS Security</h2><ul className="grid3">{items.map(t=><li key={t} className="reveal flex gap-3 border border-gold p-5"><ShieldCheck className="text-gold shrink-0"/>{t}</li>)}</ul></div></section>}
