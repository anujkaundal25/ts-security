import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import ServiceCard from "@/components/ServiceCard";
import {services} from "@/lib/data";
export const metadata={title:"Services",description:"Security guards, gunmen, bouncers, personal security, PSO and personal assistants.",openGraph:{title:"Services | TS Security",description:"Security guards, gunmen, bouncers, personal security, PSO and personal assistants."}};
export default function Services(){return <><Hero title="Our Services" sub="Security for events, businesses, homes and individuals."/><div className="wrap sec grid3">{services.map(s=><ServiceCard full key={s.id} s={s}/>)}</div><CTA/></>}
