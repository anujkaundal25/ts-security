// Edit all company details here
export const site={phone:"",whatsapp:"",email:"",address:"",hours:"",mapQuery:"",social:{Facebook:"",Instagram:"",LinkedIn:""},logo:"/logo/ts-security-logo.webp"};
export const tel=site.phone?`tel:${site.phone.replace(/\s/g,"")}`:"/contact";
export const wa=site.whatsapp?`https://wa.me/${site.whatsapp.replace(/\D/g,"")}`:"/contact";
export const stats=[["Years of Experience",null],["Trained Security Personnel",null],["Clients Served",null],["Security Support","24/7"]];
export const services = [
  {
    id: "security-guards",
    title: "Security Guards & Gunman Services",
    text: "Uniformed guards and gunmen for day and night duty.",
    duties: ["Gate duty", "Patrolling", "Visitor records"],
    image: "/images/0.svg",
  },
  {
    id: "personal-security",
    title: "Personal Security & Bouncer Services",
    text: "Personal protection and composed bouncers for venues and events.",
    duties: ["Entry checks", "Close escort", "Conflict de-escalation"],
    image: "/images/1.svg",
  },
  {
    id: "pso",
    title: "PSO & Personal Assistants",
    text: "Dedicated personal security officers and assistants for individuals.",
    duties: ["Personal escort", "Travel support", "Day-to-day assistance"],
    image: "/images/2.svg",
  },
];
export const gallery=["Bouncers","Security Guards","Events","Corporate Security","Team","Bouncers"].map((c,i)=>({category:c,src:`/images/${i}.svg`,alt:`${c} photograph placeholder`}));
export const nav=[["Home","/"],["About Us","/about"],["Why TS Security","/why-ts-security"],["Services","/services"],["Gallery","/gallery"],["Contact","/contact"]];
