export async function POST(req){
const fail=(error,status)=>Response.json({error},{status});
let d;try{d=await req.json()}catch{return fail("Invalid request",400)}
if(["name","phone","email","service","requirement","location","message"].some(k=>typeof d?.[k]!=="string"||!d[k].trim()||d[k].length>2000)||!/^\S+@\S+\.\S+$/.test(d.email))return fail("Please check all fields",400);
const url=process.env.CONTACT_WEBHOOK_URL;if(!url)return fail("The enquiry form is not connected yet",503);
try{const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});if(!r.ok)throw 0}catch{return fail("Delivery failed",502)}
return Response.json({ok:true})}
