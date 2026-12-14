import { EMAIL } from "../data/siteData";

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  honey?: string;
}

export interface ContactResult {
  ok: boolean;
  needsActivation?: boolean;
  message: string;
}

export async function sendContactMessage(payload: ContactPayload): Promise<ContactResult> {
  // Honeypot trap for automated bots
  if (payload.honey?.trim()) {
    return { ok: true, message: "Message sent." };
  }

  const name = payload.name.trim();
  const email = payload.email.trim();
  const subject = payload.subject.trim();
  const message = payload.message.trim();

  if (!name || !email || !subject || !message) {
    throw new Error("Please fill in all required fields.");
  }

  const customEndpoint = import.meta.env.VITE_CONTACT_API_URL as string | undefined;
  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

  if (customEndpoint) {
    const res = await fetch(customEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email, subject, message, to: EMAIL }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.message || "Failed to send message via custom API.");
    }
    return { ok: true, message: data.message || "Message delivered successfully." };
  }

  if (web3FormsKey) {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: web3FormsKey,
        from_name: `${name} (Portfolio Contact)`,
        name,
        email,
        subject: `[Portfolio] ${subject}`,
        message,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to send message via Web3Forms.");
    }
    return { ok: true, message: "Message delivered to Nagender's inbox." };
  }

  // Default zero-config delivery to nagendersingh954@gmail.com via FormSubmit AJAX
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(EMAIL)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      _replyto: email,
      _subject: `[Portfolio Contact] ${subject}`,
      message,
      _template: "table",
      _captcha: "false",
    }),
  });

  const data = await res.json().catch(() => ({}));
  const isSuccess = data?.success === true || data?.success === "true";
  const serverMsg = typeof data?.message === "string" ? data.message : "";

  if (!res.ok && !isSuccess) {
    throw new Error(serverMsg || "Could not send message right now. Please try again or email directly.");
  }

  if (!isSuccess && /activat/i.test(serverMsg)) {
    return {
      ok: true,
      needsActivation: true,
      message: serverMsg,
    };
  }

  if (!isSuccess) {
    throw new Error(serverMsg || "Could not deliver message. Please try again or email directly.");
  }

  return {
    ok: true,
    message: `Your message has been sent directly to ${EMAIL}.`,
  };
}
