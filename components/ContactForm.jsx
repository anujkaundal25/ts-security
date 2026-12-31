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
      const response = await fetch("/api/enquiry", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      // Static hosting has no enquiry API and answers with an HTML page
      const result = await response.json().catch(() => ({
        error: "The enquiry form is not connected yet",
      }));
      if (!response.ok || !result.ok) throw new Error(result.error);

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
