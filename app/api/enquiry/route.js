const requiredFields = ["name", "phone", "email", "service", "requirement"];
const optionalFields = ["location", "message"];
const maxLength = 2000;
const emailPattern = /^\S+@\S+\.\S+$/;

function fail(error, status) {
  return Response.json({ error }, { status });
}

function isValid(data) {
  const isText = (field) => typeof data?.[field] === "string" && data[field].length <= maxLength;
  const fieldsAreValid =
    [...requiredFields, ...optionalFields].every(isText) &&
    requiredFields.every((field) => data[field].trim());
  return fieldsAreValid && emailPattern.test(data.email);
}

// Checks the contact form and passes it on to CONTACT_WEBHOOK_URL
export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return fail("Invalid request", 400);
  }

  if (!isValid(data)) return fail("Please check all fields", 400);

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) return fail("The enquiry form is not connected yet", 503);

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
  } catch {
    return fail("Delivery failed", 502);
  }

  return Response.json({ ok: true });
}
