
import nodemailer from "nodemailer";

/* =====================================================
   DEVFOLIO-AI EMAIL SERVICE

   - Signup email verification
   - Account deletion verification
   - Secure SMTP delivery
   - Premium branded email templates
===================================================== */

let transporter = null;

/* =====================================================
   SMTP TRANSPORTER
===================================================== */

const getTransporter = () => {
  if (transporter) {
    return transporter;
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);

  const secure =
    String(
      process.env.SMTP_SECURE || "false"
    ).toLowerCase() === "true";

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error(
      "SMTP configuration is missing."
    );
  }

  transporter = nodemailer.createTransport({
    host,
    port,
    secure,

    auth: {
      user,
      pass,
    },

    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  });

  return transporter;
};

/* =====================================================
   ESCAPE HTML
===================================================== */

const escapeHTML = (value = "") => {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
};

/* =====================================================
   EMAIL CONFIGURATION
===================================================== */

const EMAIL_CONFIG = Object.freeze({
  verification: {
    subject: "Verify your email | DevFolio-AI",

    category:
      "ACCOUNT SECURITY / EMAIL VERIFICATION",

    heading: "Verify your email.",

    description:
      "You're one step closer to building your future. Use the verification code below to activate your DevFolio-AI account.",

    codeLabel: "YOUR VERIFICATION CODE",

    expiry: 10,

    accent: "#ffffff",

    cardBackground: "#1b1b1b",

    cardBorder: "#333333",

    securityHeading:
      "Keep your account secure.",

    securityMessage:
      "Never share this code with anyone. DevFolio-AI will never ask you to disclose your verification code.",

    ignoreMessage:
      "If you did not request this email, you can safely ignore it.",
  },

  deletion: {
    subject:
      "Confirm account deletion | DevFolio-AI",

    category:
      "ACCOUNT SECURITY / ACCOUNT DELETION",

    heading: "Confirm account deletion.",

    description:
      "A request was made to permanently delete your DevFolio-AI account. Use the security code below to verify your identity before continuing.",

    codeLabel: "YOUR ACCOUNT DELETION CODE",

    expiry: 5,

    accent: "#efa0a0",

    cardBackground: "#201616",

    cardBorder: "#593333",

    securityHeading:
      "Account deletion is permanent.",

    securityMessage:
      "Only enter this code if you personally requested account deletion. Never share it with anyone, including someone claiming to be DevFolio-AI Support.",

    ignoreMessage:
      "If you did not request account deletion, do not use or share this code. Sign out of unfamiliar sessions, secure your sign-in account and contact our support team.",
  },
});

/* =====================================================
   VALIDATE EMAIL AND OTP
===================================================== */

const validateEmailPayload = ({
  email,
  otp,
}) => {
  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    throw new Error(
      "A valid email address is required."
    );
  }

  if (
    typeof otp !== "string" ||
    !/^\d{6}$/.test(otp)
  ) {
    throw new Error(
      "A valid verification code is required."
    );
  }
};

/* =====================================================
   PREMIUM EMAIL TEMPLATE
===================================================== */

const createEmailTemplate = ({
  name,
  otp,
  type,
}) => {
  const config = EMAIL_CONFIG[type];

  if (!config) {
    throw new Error("Invalid email type.");
  }

  const safeName = escapeHTML(
    name || "there"
  );

  const safeOTP = escapeHTML(otp);

  const year = new Date().getFullYear();

  return `
<!DOCTYPE html>
<html lang="en">

<head>

  <meta charset="UTF-8" />

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  />

  <title>${escapeHTML(config.subject)}</title>

</head>

<body style="
  margin:0;
  padding:0;
  background-color:#080808;
  font-family:Arial,Helvetica,sans-serif;
  color:#ffffff;
">

  <table
    role="presentation"
    width="100%"
    cellspacing="0"
    cellpadding="0"
    style="background-color:#080808;"
  >

    <tr>

      <td align="center" style="padding:32px 16px;">

        <table
          role="presentation"
          width="100%"
          cellspacing="0"
          cellpadding="0"
          style="
            max-width:560px;
            background-color:#111111;
            border:1px solid #292929;
            border-radius:16px;
          "
        >

          <!-- BRAND HEADER -->

          <tr>

            <td style="
              padding:30px 28px;
              border-bottom:1px solid #292929;
            ">

              <table
                role="presentation"
                cellspacing="0"
                cellpadding="0"
              >

                <tr>

                  <td style="
                    width:44px;
                    height:44px;
                    background:#ffffff;
                    color:#111111;
                    font-size:26px;
                    font-weight:800;
                    text-align:center;
                    border-radius:9px;
                  ">
                    D
                  </td>

                  <td style="padding-left:13px;">

                    <div style="
                      color:#ffffff;
                      font-size:20px;
                      font-weight:700;
                    ">
                      DevFolio-AI
                    </div>

                    <div style="
                      color:#888888;
                      font-size:10px;
                      letter-spacing:2px;
                      margin-top:5px;
                    ">
                      AI CAREER PLATFORM
                    </div>

                  </td>

                </tr>

              </table>

            </td>

          </tr>

          <!-- MAIN CONTENT -->

          <tr>

            <td style="padding:36px 28px;">

              <p style="
                color:#999999;
                font-size:10px;
                font-weight:600;
                letter-spacing:1.5px;
                margin:0 0 18px;
              ">
                ${escapeHTML(config.category)}
              </p>

              <h1 style="
                font-size:32px;
                line-height:1.2;
                letter-spacing:-1.2px;
                color:#ffffff;
                margin:0 0 24px;
              ">
                ${escapeHTML(config.heading)}
              </h1>

              <p style="
                color:#dddddd;
                font-size:15px;
                line-height:1.8;
                margin:0 0 12px;
              ">
                Hi ${safeName},
              </p>

              <p style="
                color:#aaaaaa;
                font-size:14px;
                line-height:1.8;
                margin:0 0 28px;
              ">
                ${escapeHTML(config.description)}
              </p>

              <!-- OTP CARD -->

              <table
                role="presentation"
                width="100%"
                cellspacing="0"
                cellpadding="0"
                style="
                  background:${config.cardBackground};
                  border:1px solid ${config.cardBorder};
                  border-radius:12px;
                "
              >

                <tr>

                  <td
                    align="center"
                    style="padding:28px 10px;"
                  >

                    <p style="
                      color:#999999;
                      font-size:10px;
                      letter-spacing:2px;
                      margin:0 0 18px;
                    ">
                      ${escapeHTML(config.codeLabel)}
                    </p>

                    <div style="
                      color:${config.accent};
                      font-family:monospace;
                      font-size:36px;
                      font-weight:700;
                      letter-spacing:7px;
                    ">
                      ${safeOTP}
                    </div>

                    <p style="
                      color:#999999;
                      font-size:12px;
                      margin:18px 0 0;
                    ">
                      Valid for ${config.expiry} minutes
                    </p>

                  </td>

                </tr>

              </table>

              <!-- SECURITY NOTICE -->

              <div style="
                margin-top:26px;
                padding:16px;
                background:#171717;
                border-left:3px solid ${
                  type === "deletion"
                    ? "#b85b5b"
                    : "#777777"
                };
                border-radius:5px;
              ">

                <p style="
                  color:${config.accent};
                  font-size:13px;
                  font-weight:600;
                  margin:0 0 8px;
                ">
                  ${escapeHTML(config.securityHeading)}
                </p>

                <p style="
                  color:#999999;
                  font-size:12px;
                  line-height:1.7;
                  margin:0;
                ">
                  ${escapeHTML(config.securityMessage)}
                </p>

              </div>

              <p style="
                color:#888888;
                font-size:12px;
                line-height:1.8;
                margin:24px 0 0;
              ">
                ${escapeHTML(config.ignoreMessage)}
              </p>

            </td>

          </tr>

          <!-- FOOTER -->

          <tr>

            <td style="
              padding:26px 28px;
              border-top:1px solid #292929;
            ">

              <p style="
                color:#dddddd;
                font-size:13px;
                font-weight:600;
                margin:0 0 10px;
              ">
                Build your career. Powered by AI.
              </p>

              <p style="
                color:#888888;
                font-size:12px;
                line-height:1.8;
                margin:0 0 12px;
              ">
                Need help?

                <a
                  href="mailto:devfolioai.team@gmail.com"
                  style="color:#bbbbbb;"
                >
                  Contact DevFolio-AI Support
                </a>

              </p>

              <p style="
                color:#777777;
                font-size:11px;
                line-height:1.8;
                margin:0;
              ">
                &copy; ${year} DevFolio-AI
                <br />
                Early Access V0.1
              </p>

            </td>

          </tr>

        </table>

      </td>

    </tr>

  </table>

</body>

</html>
  `;
};

/* =====================================================
   PLAIN TEXT EMAIL

   Used when HTML rendering is unavailable.
===================================================== */

const createPlainTextEmail = ({
  name,
  otp,
  type,
}) => {
  const config = EMAIL_CONFIG[type];

  return `
Hi ${name || "there"},

${config.heading}

${config.description}

${config.codeLabel}:

${otp}

This code expires ${config.expiry} minutes after generation.

${config.securityHeading}

${config.securityMessage}

${config.ignoreMessage}

Build your career. Powered by AI.

DevFolio-AI Team
devfolioai.team@gmail.com
  `.trim();
};

/* =====================================================
   CENTRAL EMAIL DELIVERY
===================================================== */

const sendOTPEmail = async ({
  name,
  email,
  otp,
  type,
}) => {
  validateEmailPayload({
    email,
    otp,
  });

  const config = EMAIL_CONFIG[type];

  if (!config) {
    throw new Error("Invalid email type.");
  }

  const mailTransporter = getTransporter();

  const result = await mailTransporter.sendMail({
    from:
      process.env.MAIL_FROM ||
      {
        name: "DevFolio-AI",
        address: process.env.SMTP_USER,
      },

    to: {
      address: email,
      name: "",
    },

    subject: config.subject,

    text: createPlainTextEmail({
      name,
      otp,
      type,
    }),

    html: createEmailTemplate({
      name,
      otp,
      type,
    }),
  });

  if (
    !Array.isArray(result.accepted) ||
    result.accepted.length === 0
  ) {
    throw new Error(
      "Email provider did not accept the message."
    );
  }

  return {
    success: true,
  };
};

/* =====================================================
   SEND SIGNUP EMAIL VERIFICATION OTP

   Existing function preserved.
===================================================== */

export const sendVerificationEmail = async ({
  name,
  email,
  otp,
}) => {
  return sendOTPEmail({
    name,
    email,
    otp,
    type: "verification",
  });
};

/* =====================================================
   SEND ACCOUNT DELETION OTP

   Separate from signup verification.
===================================================== */

export const sendAccountDeletionEmail = async ({
  name,
  email,
  otp,
}) => {
  return sendOTPEmail({
    name,
    email,
    otp,
    type: "deletion",
  });
};

/* =====================================================
   VERIFY SMTP CONNECTION

   Existing function preserved.
===================================================== */

export const verifyEmailConnection = async () => {
  const mailTransporter = getTransporter();

  await mailTransporter.verify();

  return {
    success: true,
    message: "SMTP connection verified.",
  };
};
