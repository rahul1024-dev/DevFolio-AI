

const getFromAddress = (from) => {
  if (typeof from === "string") {
    return from;
  }

  if (from && typeof from === "object" && from.address) {
    return from.name
      ? `${from.name} <${from.address}>`
      : from.address;
  }

  return (
    process.env.MAIL_FROM ||
    "DevFolio-AI <no-reply@devfolioai.online>"
  );
};

const getRecipients = (value) => {
  if (!value) return [];

  const values = Array.isArray(value) ? value : [value];

  return values.map((item) => {
    if (typeof item === "string") return item;

    if (item.address) {
      return item.name
        ? `${item.name} <${item.address}>`
        : item.address;
    }

    return String(item);
  });
};

export const gmailTransporter = {
  sendMail: async (options) => {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      throw new Error("RESEND_API_KEY is missing.");
    }

    if (!options.to || !options.subject) {
      throw new Error("Email recipient and subject are required.");
    }

    const payload = {
      from: getFromAddress(options.from),
      to: getRecipients(options.to),
      subject: options.subject,
      html: options.html,
      text: options.text,
    };

    if (options.cc) {
      payload.cc = getRecipients(options.cc);
    }

    if (options.bcc) {
      payload.bcc = getRecipients(options.bcc);
    }

    if (options.replyTo || options.reply_to) {
      payload.reply_to = getRecipients(
        options.replyTo || options.reply_to
      );
    }

    const response = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("Resend API error:", {
        status: response.status,
        message: result.message || result.name || "Email sending failed",
      });

      throw new Error(
        result.message || "Resend email delivery failed."
      );
    }

    const recipients = getRecipients(options.to);

    console.log("Resend accepted email:", result.id);

    return {
      messageId: result.id,
      accepted: recipients,
      rejected: [],
      response: "Email accepted by Resend",
    };
  },

  verify: async () => {
    if (!process.env.RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is missing.");
    }

    return true;
  },
};
