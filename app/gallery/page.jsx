import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import Gallery from "@/components/Gallery";
export const metadata={title:"Gallery",description:"TS Security photo gallery.",openGraph:{title:"Gallery | TS Security",description:"TS Security photo gallery."}};
export default function GalleryPage(){return <><Hero title="Gallery" sub="Our teams and assignments."/><div className="wrap sec"><Gallery/></div><CTA/></>}
