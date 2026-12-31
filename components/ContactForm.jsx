"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { industries, services } from "@/lib/data";

const fields = [
  { name: "name", label: "Full Name", type: "text" },
  { name: "phone", label: "Phone Number", type: "tel", pattern: "[0-9+ ()\\-]{7,18}" },
  { name: "email", label: "Email Address", type: "email" },
  { name: "location", label: "Location", type: "text", optional: true },
];

// EmailJS sends the enquiry from the browser, so it also works on static hosting.
// These IDs are public by design. "primary_service" is the default email service of the account.
const emailjs = {
  service_id: "primary_service",
  template_id: "template_b92hkkp",
  user_id: "7CTGRanSovsPebnWg",
};

// {{message}} holds every detail of the enquiry, so the template needs no other field in its body.
// {{name}}, {{phone}}, {{email}}, {{location}}, {{requirement}}, {{service}}, {{title}} and {{time}}
// also work, for example in the subject or "Reply To".
async function sendEnquiry(data) {
  const details = [
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Location: ${data.location || "-"}`,
    `Requirement: ${data.requirement}`,
    `Service: ${data.service}`,
    `Message: ${data.message || "-"}`,
  ].join("\n");

  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...emailjs,
      template_params: {
        ...data,
        message: details,
        title: `${data.service} - ${data.requirement}`,
        time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      },
    }),
  });

  if (!response.ok) {
    console.error("EmailJS:", response.status, await response.text());
    throw new Error("the enquiry could not be delivered");
  }
}

// marked: puts * on the required fields and makes the location and message optional (Contact page)
export default function ContactForm({ marked }) {
  const star = marked ? " *" : "";

  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    setSending(true);
    setMessage("");

    try {
      await sendEnquiry(Object.fromEntries(new FormData(form)));

      form.reset();
      setMessage("Enquiry sent. We will contact you.");
    } catch (error) {
      setMessage(`Not sent: ${error.message}. Please call or WhatsApp us.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid content-start gap-4 sm:grid-cols-2">
      {fields.map(({ name, label, type, pattern, optional }) => (
        <input
          key={name}
          name={name}
          type={type}
          required={!(marked && optional)}
          pattern={pattern}
          placeholder={marked && optional ? label : label + star}
          aria-label={label}
          className="form-field"
        />
      ))}

      <SelectField
        name="requirement"
        label="Event / Security Requirement"
        star={star}
        options={[...industries, "Other"]}
      />
      <SelectField
        name="service"
        label="Select a Service"
        star={star}
        options={services.map(({ title }) => title)}
      />

      <textarea
        name="message"
        rows={marked ? 8 : 4}
        required={!marked}
        placeholder="Message"
        aria-label="Message"
        className="form-field col-span-full"
      />

      <button disabled={sending} className="form-btn">
        {sending ? "Sending…" : "Submit Enquiry"}
        <ArrowRight size={18} />
      </button>
      <p role="status" className="col-span-full empty:hidden">
        {message}
      </p>
    </form>
  );
}

function SelectField({ name, label, star, options }) {
  return (
    <select name={name} required aria-label={label} defaultValue="" className="form-field">
      <option value="">{label + star}</option>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );
}
