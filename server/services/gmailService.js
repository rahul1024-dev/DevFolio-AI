
import nodemailer from "nodemailer";

const createSmtpTransporter = () => {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("SMTP configuration is missing.");
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 465),
    secure: SMTP_SECURE === "true",
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });
};

export const gmailTransporter = {
  sendMail: async (options) => {
    const transporter = createSmtpTransporter();

    const result = await transporter.sendMail({
      ...options,
      from:
        options.from ||
        process.env.MAIL_FROM ||
        {
          name: "DevFolio-AI",
          address: process.env.SMTP_USER,
        },
    });

    return {
      ...result,
      accepted: result.accepted || [],
      rejected: result.rejected || [],
    };
  },

  verify: async () => {
    const transporter = createSmtpTransporter();
    await transporter.verify();
    return true;
  },
};
