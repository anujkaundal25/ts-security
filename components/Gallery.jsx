"use client";
import {useState,useEffect} from "react";
import {gallery} from "@/lib/data";
const cats=["All","Bouncers","Security Guards","Events","Corporate Security","Team"];
export default function Gallery({preview}){const [cat,setCat]=useState("All"),[i,setI]=useState(null);
const list=gallery.filter(g=>cat==="All"||g.category===cat);
const move=d=>setI(x=>(x+d+list.length)%list.length);
useEffect(()=>{if(i===null)return;const k=e=>{if(e.key==="Escape")setI(null);if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1)};addEventListener("keydown",k);return()=>removeEventListener("keydown",k)},[i,list.length]);
return <>{!preview&&<div className="flex flex-wrap gap-2 mb-8">{cats.map(c=><button key={c} onClick={()=>setCat(c)} aria-pressed={cat===c} className={`border border-gold px-4 py-2 ${cat===c?"bg-gold text-white":""}`}>{c}</button>)}</div>}
<div className="grid3">{list.map((g,n)=><button key={g.src} onClick={()=>setI(n)} className="overflow-hidden"><img src={g.src} alt={g.alt} className="w-full aspect-[4/3] object-cover transition duration-500 hover:scale-105"/></button>)}</div>
{i!==null&&<div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-navy/95 flex flex-col items-center justify-center gap-4 p-4"><img src={list[i].src} alt={list[i].alt} className="max-h-[70vh] w-full object-contain"/><div className="flex gap-3"><button className="btn" onClick={()=>move(-1)}>Previous</button><button className="btn alt text-white" onClick={()=>setI(null)}>Close</button><button className="btn" onClick={()=>move(1)}>Next</button></div></div>}</>}
