import { Oxanium, Poppins } from "next/font/google";
import ScrollAnimations from "@/components/ScrollAnimations";
import FloatingContact from "@/components/ui/FloatingContact";
import Footer from "@/components/ui/Footer";
import Navbar from "@/components/ui/Navbar";
import { siteUrl } from "@/lib/data";
import "./globals.css";

// Headings
const oxanium = Oxanium({
  subsets: ["latin"],
  variable: "--font-oxanium",
});

// All other text
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
});

const description = "Professional bouncers, security guards and event security by TS Security.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TS Security – Bouncers & Security Services",
    template: "%s | TS Security",
  },
  description,
  icons: {
    icon: { url: "/logo/fav-icon.webp", type: "image/webp", sizes: "45x45" },
  },
  openGraph: { title: "TS Security", description, type: "website" },
};

export default function Layout({ children }) {
  return (
    <html
      lang="en"
      className={`${oxanium.variable} ${poppins.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingContact />
        <ScrollAnimations />
      </body>
    </html>
  );
}
