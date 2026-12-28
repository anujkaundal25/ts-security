"use client";
import Link from "next/link";
import Image from "next/image";
import {useState,useEffect} from "react";
import {usePathname} from "next/navigation";
import {Menu,X,ChevronDown} from "lucide-react";
import {nav,services,site} from "@/lib/data";
export default function Navbar(){
const [open,setOpen]=useState(false),[drop,setDrop]=useState(false),path=usePathname();
useEffect(()=>{setOpen(false);setDrop(false)},[path]);
return <header className="sticky top-0 z-40 bg-white text-navy border-b border-gold"><nav className="wrap flex flex-wrap items-center justify-between py-3">
<Link href="/"><Image src={site.logo} alt="TS Security" width={64} height={64} loading="eager" className="h-16 w-16"/></Link>
<button className="lg:hidden p-2" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
<ul className={`${open?"flex":"hidden"} max-h-[75vh] overflow-y-auto w-full flex-col gap-4 py-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:overflow-visible lg:py-0`}>
{nav.map(([n,h])=><li key={h} className="relative"><span className="flex items-center gap-1"><Link href={h} className={path===h?"text-gold":"hover:text-gold"}>{n}</Link>
{h==="/services"&&<button aria-label="Show services" aria-expanded={drop} onClick={()=>setDrop(!drop)}><ChevronDown size={16}/></button>}</span>
{h==="/services"&&drop&&<ul className="bg-white border border-gold p-3 space-y-2 lg:absolute lg:w-64 lg:top-9">{services.map(s=><li key={s.id}><Link href={`/services#${s.id}`} onClick={()=>{setDrop(false);setOpen(false)}} className="hover:text-gold">{s.title}</Link></li>)}</ul>}</li>)}
<li><Link href="/contact" className="btn">Get a Quote</Link></li></ul></nav></header>}
