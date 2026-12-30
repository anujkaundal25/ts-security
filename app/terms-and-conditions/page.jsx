import LegalPage from "@/components/LegalPage";

const description = "Terms for using the TS Security website and requesting our services.";

export const metadata = {
  title: "Terms & Conditions",
  description,
  openGraph: { title: "Terms & Conditions | TS Security", description },
};

const sections = [
  {
    heading: "Using this website",
    text: "You may use this website to learn about our services and to contact us. Please do not:",
    points: [
      "Send false details or enquiries on behalf of someone else without permission",
      "Try to damage, overload or break into the website",
      "Copy our text, logo or images for business use without our written permission",
    ],
  },
  {
    heading: "Enquiries and quotes",
    text: "Sending an enquiry does not create a booking. A quote depends on the location, number of personnel, duty hours and risks you tell us about, and it may change if those details change.",
  },
  {
    heading: "Security services",
    text: "Our services begin only after both sides agree in writing on the scope, dates, charges and payment terms. If that agreement differs from this page, the agreement applies.",
  },
  {
    heading: "Your responsibilities",
    text: "To help us work safely, we ask clients to:",
    points: [
      "Give correct details about the site, event and known risks",
      "Provide safe access and working conditions for our personnel",
      "Follow the laws and permissions that apply to the site or event",
    ],
  },
  {
    heading: "Website information",
    text: "We try to keep this website correct and up to date, but we cannot promise that it is always complete or free of errors. Photos may be for illustration.",
  },
  {
    heading: "Our responsibility",
    text: "Security personnel reduce risk but cannot remove it completely. As far as the law allows, we are not responsible for losses caused by using this website. Responsibility for a security service is set out in the written agreement for that service.",
  },
  {
    heading: "Law that applies",
    text: "These terms follow the laws of India.",
  },
  {
    heading: "Changes to these terms",
    text: "We may update these terms. The latest version is always on this page, with the date at the top.",
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      photo="terms-and-conditions"
      title="Terms & Conditions"
      intro="These terms apply when you use the TS Security website or ask us for security services."
      sections={sections}
    />
  );
}
