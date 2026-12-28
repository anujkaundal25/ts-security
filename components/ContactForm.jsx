"use client";
import {useState} from "react";
import {services} from "@/lib/data";
const fields=[["name","Full Name","text"],["phone","Phone Number","tel"],["email","Email Address","email"],["requirement","Event / Security Requirement","text"],["location","Location","text"]];
export default function ContactForm(){const [state,set]=useState({busy:false,msg:""});
async function send(e){e.preventDefault();const f=e.currentTarget;set({busy:true,msg:""});
try{const r=await fetch("/api/enquiry",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(f)))});const j=await r.json();if(!r.ok)throw new Error(j.error);f.reset();set({busy:false,msg:"Enquiry sent. We will contact you."})}
catch(err){set({busy:false,msg:`Not sent: ${err.message}. Please call or WhatsApp us.`})}}
const c="mt-1 w-full border border-navy/30 p-3";
return <form onSubmit={send} className="space-y-4">{fields.map(([n,l,t])=><label key={n} className="block">{l}<input name={n} type={t} required pattern={n==="phone"?"[0-9+ ()\\-]{7,18}":undefined} className={c}/></label>)}
<label className="block">Service Required<select name="service" required className={c}><option value="">Select a service</option>{services.map(s=><option key={s.id}>{s.title}</option>)}</select></label>
<label className="block">Message<textarea name="message" rows="4" required className={c}/></label>
<button disabled={state.busy} className="btn">{state.busy?"Sending…":"Submit Enquiry"}</button><p role="status">{state.msg}</p></form>}
