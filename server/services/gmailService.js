import nodemailer from "nodemailer";
import { OAuth2Client } from "google-auth-library";

const mimeTransport = nodemailer.createTransport({
  streamTransport: true,
  buffer: true,
  newline: "windows",
});

let oauthClient = null;

const getOAuthClient = () => {
  const {
    GMAIL_CLIENT_ID,
    GMAIL_CLIENT_SECRET,
    GMAIL_REFRESH_TOKEN,
    GMAIL_USER,
  } = process.env;

  if (
    !GMAIL_CLIENT_ID ||
    !GMAIL_CLIENT_SECRET ||
    !GMAIL_REFRESH_TOKEN ||
    !GMAIL_USER
  ) {
    throw new Error("Gmail API configuration is missing.");
  }

  if (!oauthClient) {
    oauthClient = new OAuth2Client(
      GMAIL_CLIENT_ID,
      GMAIL_CLIENT_SECRET
    );

    oauthClient.setCredentials({
      refresh_token: GMAIL_REFRESH_TOKEN,
    });
  }

  return oauthClient;
};

const getAccessToken = async () => {
  try {
    const client = getOAuthClient();
    const { token } = await client.getAccessToken();

    if (!token) {
      throw new Error("Access token unavailable.");
    }

    return token;
  } catch {
    throw new Error("Gmail authentication failed.");
  }
};

export const sendMail = async (options) => {
  const token = await getAccessToken();

  const mime = await mimeTransport.sendMail({
    ...options,

    from: {
      name: "DevFolio-AI",
      address: process.env.GMAIL_USER,
    },
  });

  const raw = mime.message.toString("base64url");

  let response;

  try {
    response = await fetch(
      "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify({ raw }),

        signal: AbortSignal.timeout(20000),
      }
    );
  } catch {
    throw new Error("Gmail API connection failed.");
  }

  if (!response.ok) {
    throw new Error(
      `Gmail API rejected the request (${response.status}).`
    );
  }

  const result = await response.json();

  if (!result.id) {
    throw new Error("Gmail API did not confirm acceptance.");
  }

  return {
    success: true,
    messageId: result.id,
    accepted: mime.envelope.to,
    rejected: [],
  };
};

export const gmailTransporter = {
  sendMail,

  verify: async () => {
    await getAccessToken();
    return true;
  },
};