import LegalPage from "@/components/LegalPage";

const description = "How TS Security collects, uses and protects your information.";

export const metadata = {
  title: "Privacy Policy",
  description,
  openGraph: { title: "Privacy Policy | TS Security", description },
};

const sections = [
  {
    heading: "Information we collect",
    text: "We collect only the details you give us when you call, email or send the enquiry form:",
    points: [
      "Your name, phone number and email address",
      "The location and type of security you need",
      "The service you select and the message you write",
    ],
  },
  {
    heading: "How we use your information",
    text: "We use these details to:",
    points: [
      "Reply to your enquiry and prepare a quote",
      "Plan and provide the security service you ask for",
      "Keep records that the law requires",
    ],
  },
  {
    heading: "Who we share it with",
    text: "We do not sell your information. We share it only when needed:",
    points: [
      "With our staff who handle your enquiry or assignment",
      "With service providers that run this website or deliver our enquiry messages",
      "With authorities, when the law requires it",
    ],
  },
  {
    heading: "Google Maps and other websites",
    text: "Our contact section shows a map from Google. When it loads, Google may receive your IP address and may use cookies under its own privacy policy. Our website may also link to other websites, which have their own policies.",
  },
  {
    heading: "How long we keep it",
    text: "We keep your details for as long as we need them to handle your enquiry, provide our service or meet legal duties. After that we delete them.",
  },
  {
    heading: "Keeping it safe",
    text: "We take reasonable steps to protect your information. No website or email is completely secure, so please do not send sensitive details, such as bank information, through the enquiry form.",
  },
  {
    heading: "Your choices",
    text: "You can ask us to show, correct or delete the information we hold about you, or tell us to stop contacting you. Use the contact details below.",
  },
  {
    heading: "Changes to this policy",
    text: "We may update this policy. The latest version is always on this page, with the date at the top.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      photo="privacy-policy"
      title="Privacy Policy"
      intro="This policy explains what information TS Security collects through this website, and what we do with it."
      sections={sections}
    />
  );
}
