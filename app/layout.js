import "./globals.css";
import { Barlow, Barlow_Condensed } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const barlow = Barlow({ subsets: ["latin"], weight: ["400", "600", "700"], style: ["normal", "italic"], variable: "--font-barlow" });
const condensed = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-barlow-condensed" });

const description="Professional bouncers, security guards and event security by TS Security.";
export const metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"),title:{default:"TS Security – Bouncers & Security Services",template:"%s | TS Security"},description,icons:{icon:{url:"/logo/fav-icon.webp",type:"image/webp",sizes:"45x45"}},openGraph:{title:"TS Security",description,type:"website"}};
export default function Layout({children}){return <html lang="en" className={`${barlow.variable} ${condensed.variable}`} data-scroll-behavior="smooth"><body><Navbar/><main>{children}</main><Footer/></body></html>}
