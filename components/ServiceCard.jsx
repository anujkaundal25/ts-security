import Link from "next/link";
export default function ServiceCard({s,full}){return <article id={full?s.id:undefined} className="box reveal scroll-mt-24 hover:-translate-y-1 transition">
<img src={s.image} alt={`${s.title} placeholder`} className="mb-4 aspect-video w-full object-cover"/><h3>{s.title}</h3><p className="my-2">{s.text}</p>
{full&&<ul className="list-disc pl-5 mb-4 marker:text-gold">{s.duties.map(d=><li key={d}>{d}</li>)}</ul>}
<Link href={full?"/contact":`/services#${s.id}`} className="btn">{full?"Get a Quote":"Learn More"}</Link></article>}
