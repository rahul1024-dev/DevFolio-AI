import { Link } from "react-router-dom";
import { FiInfo, FiMail } from "react-icons/fi";

import LegalLayout from "./LegalLayout";

const sections = [
  { id: "introduction", title: "Introduction" },
  { id: "information", title: "Information We Collect" },
  { id: "usage", title: "How We Use Information" },
  { id: "public-portfolios", title: "Public Portfolios" },
  { id: "third-party", title: "Third-Party Services" },
  { id: "artificial-intelligence", title: "Artificial Intelligence" },
  { id: "data-security", title: "Data Security" },
  { id: "data-retention", title: "Data Retention" },
  { id: "privacy-rights", title: "Your Privacy Rights" },
  { id: "cookies", title: "Cookies and Local Storage" },
  { id: "children", title: "Children's Privacy" },
  { id: "international", title: "International Data Processing" },
  { id: "changes", title: "Changes to This Policy" },
  { id: "contact", title: "Contact Us" },
];

function PrivacySection({ index, children }) {
  const section = sections[index];

  return (
    <section
      id={section.id}
      className="df-legal-section"
      aria-labelledby={`${section.id}-heading`}
    >
      <span className="df-legal-section-number">
        SECTION {String(index + 1).padStart(2, "0")}
      </span>

      <h2 id={`${section.id}-heading`}>
        {section.title}
      </h2>

      {children}
    </section>
  );
}

function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      description="Understand how DevFolio-AI collects, uses, stores and manages your personal information."
      lastUpdated="December 22, 2026"
      sections={sections}
    >

      {/* 01 — INTRODUCTION */}

      <PrivacySection index={0}>
        <p>
          DevFolio-AI is a career development platform designed
          to help students, developers and job seekers build
          their professional identity and explore career
          opportunities.
        </p>

        <p>
          This Privacy Policy explains how we handle personal
          information when you access our website, create an
          account, build a portfolio or communicate with our
          team.
        </p>

        <p>
          In this policy, "DevFolio-AI", "we", "our" and "us"
          refer to the team operating the DevFolio-AI platform.
        </p>

        <div className="df-legal-notice">
          <FiInfo aria-hidden="true" />

          <div>
            <strong>Early Access Information</strong>

            <p>
              DevFolio-AI is currently preparing its Early
              Access release. Portfolio Studio is the primary
              public product. Additional career and AI tools
              are being developed and may become available
              in future releases.
            </p>
          </div>
        </div>
      </PrivacySection>

      {/* 02 — INFORMATION WE COLLECT */}

      <PrivacySection index={1}>
        <p>
          The information we collect depends on how you use
          DevFolio-AI and which features you choose to access.
        </p>

        <h3>Account Information</h3>

        <ul>
          <li>Full name and email address.</li>

          <li>
            Password information used to authenticate
            your account.
          </li>

          <li>
            Account verification and authentication
            information.
          </li>

          <li>
            Google account information when you choose
            Google Sign-In.
          </li>
        </ul>

        <h3>Portfolio Information</h3>

        <p>
          When creating a portfolio, you may voluntarily
          provide information such as:
        </p>

        <ul>
          <li>Professional name, title and biography.</li>
          <li>Email address and phone number.</li>
          <li>Education and work experience.</li>
          <li>Technical skills and certifications.</li>
          <li>Projects and project descriptions.</li>
          <li>Profile photographs and project images.</li>
          <li>Social media and professional profile links.</li>
          <li>Portfolio username and publishing preferences.</li>
        </ul>

        <h3>Technical and Security Information</h3>

        <p>
          Our application and infrastructure may process
          technical information necessary to operate and
          secure the service, including authentication
          sessions, request information, IP addresses
          and application errors.
        </p>

        <h3>Communications</h3>

        <p>
          When you contact our team, we may receive your
          name, email address, feedback, support requests
          and any information you choose to include.
        </p>

        <p>
          Please avoid submitting unnecessary sensitive
          information, government identification numbers,
          financial details or other people's private
          information.
        </p>
      </PrivacySection>

      {/* 03 — HOW WE USE INFORMATION */}

      <PrivacySection index={2}>
        <p>
          We process information for purposes associated
          with providing and maintaining DevFolio-AI.
        </p>

        <ul>
          <li>Create and manage user accounts.</li>

          <li>
            Authenticate users and maintain secure
            account sessions.
          </li>

          <li>
            Save, edit, preview and publish portfolios.
          </li>

          <li>
            Process and deliver uploaded portfolio images.
          </li>

          <li>
            Provide password recovery and account
            verification functionality.
          </li>

          <li>
            Respond to support requests and feedback.
          </li>

          <li>
            Identify technical problems and improve
            platform reliability.
          </li>

          <li>
            Prevent unauthorized access, abuse and
            fraudulent activity.
          </li>

          <li>
            Comply with applicable legal obligations.
          </li>
        </ul>

        <p>
          Where consent is required under applicable law,
          we will seek it for the relevant processing
          activity.
        </p>
      </PrivacySection>

      {/* 04 — PUBLIC PORTFOLIOS */}

      <PrivacySection index={3}>
        <p>
          Portfolio Studio allows you to create a
          professional portfolio and publish it through
          a public portfolio URL.
        </p>

        <p>
          Publishing a portfolio makes its displayed
          content accessible to people without a
          DevFolio-AI account.
        </p>

        <ul>
          <li>
            Published portfolios may be viewed and shared
            by other people.
          </li>

          <li>
            Public portfolio content may be indexed
            by search engines.
          </li>

          <li>
            Information you include in your public
            portfolio may be copied or downloaded
            by visitors.
          </li>

          <li>
            Uploaded images may be accessible through
            their direct media URLs.
          </li>
        </ul>

        <div className="df-legal-notice">
          <FiInfo aria-hidden="true" />

          <div>
            <strong>You control what you publish</strong>

            <p>
              Review your portfolio carefully before
              publishing. Only include information you
              are comfortable making publicly available.
            </p>
          </div>
        </div>

        <p>
          You can unpublish or delete your portfolio
          through the available account tools.
          However, this may not immediately remove
          copies previously saved by other people,
          search engines or external services.
        </p>
      </PrivacySection>

      {/* 05 — THIRD-PARTY SERVICES */}

      <PrivacySection index={4}>
        <p>
          DevFolio-AI uses third-party infrastructure
          and services to provide platform functionality.
          These providers may process information
          necessary to deliver their services.
        </p>

        <h3>MongoDB Atlas</h3>

        <p>
          MongoDB Atlas provides database infrastructure
          for account information, portfolio content
          and other application records.
        </p>

        <p>
          Learn more:
          {" "}
          <a
            href="https://www.mongodb.com/legal/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            MongoDB Privacy Policy
          </a>
        </p>

        <h3>Cloudinary</h3>

        <p>
          Cloudinary provides image storage, optimization
          and delivery for uploaded profile photographs
          and project images.
        </p>

        <p>
          Portfolio records may contain image URLs
          and related media information. Images may
          remain accessible through their delivery
          URLs until removed from the media service.
        </p>

        <p>
          Learn more:
          {" "}
          <a
            href="https://cloudinary.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Cloudinary Privacy Policy
          </a>
        </p>

        <h3>Google Sign-In</h3>

        <p>
          When you choose Google Sign-In, DevFolio-AI
          receives Google account identity information,
          which may include your name, email address,
          Google account identifier, email verification
          status and profile picture.
        </p>

        <p>
          We use this information to authenticate you,
          identify your account, support account management
          and protect against unauthorized access.
        </p>

        <p>
          Google Sign-In does not grant DevFolio-AI access
          to your personal Gmail inbox, email messages,
          contacts, Google Drive files or calendar.
        </p>

        <h3>Gmail API and Transactional Emails</h3>

        <p>
          DevFolio-AI is implementing the Gmail API to
          send transactional communications from its
          authorized official email account.
        </p>

        <p>
          When enabled, this integration will support:
        </p>

        <ul>
          <li>Account verification emails.</li>
          <li>One-time passwords (OTPs).</li>
          <li>Password recovery emails.</li>
          <li>Account security communications.</li>
          <li>Support and contact notifications.</li>
        </ul>

        <p>
          The integration requests the gmail.send
          permission for the authorized DevFolio-AI
          email account. Users are not required to
          grant access to their personal Gmail accounts
          to receive these communications.
        </p>

        <p>
          Email delivery may involve processing recipient
          email addresses, message subjects and message
          content necessary to deliver the requested
          communication.
        </p>

        <p>
          The Gmail integration is designed to send
          messages only. It does not request permissions
          to read, search, modify or delete Gmail messages.
        </p>

        <h3>Google API Services User Data Policy</h3>

        <p>
          DevFolio-AI's use and transfer to any other
          app of information received from Google APIs
          will adhere to the Google API Services User
          Data Policy, including the Limited Use
          requirements.
        </p>

        <p>
          We do not sell Google user data or use it
          for personalized advertising or unrelated
          artificial intelligence model training.
        </p>

        <p>
          Google user data is used for the disclosed
          application functionality and is shared only
          as permitted by applicable Google API policies
          and legal requirements.
        </p>

        <p>
          Learn more:
          {" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google API Services User Data Policy
          </a>
          {" | "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Privacy Policy
          </a>
        </p>

        <h3>Hosting and Email Services</h3>

        <p>
          DevFolio-AI uses Render to host its website
          and backend application.
        </p>

        <p>
          Hosting infrastructure may process IP addresses,
          network requests, application logs and other
          technical information necessary to operate,
          maintain and secure the platform.
        </p>

        <p>
          Email service providers may process recipient
          addresses and communication content necessary
          to deliver account-related emails and support
          notifications.
        </p>

        <p>
          Learn more:
          {" "}
          <a
            href="https://render.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Render Privacy Policy
          </a>
        </p>

<h3>External Links</h3>

        <p>
          Portfolios may contain links to external
          websites, including GitHub, LinkedIn and
          personal websites. Those websites operate
          under their own privacy policies.
        </p>
      </PrivacySection>

      {/* 06 — ARTIFICIAL INTELLIGENCE */}

      <PrivacySection index={5}>
        <p>
          DevFolio-AI is developing additional
          AI-powered career tools, including resume
          analysis, interview preparation and
          career assistance.
        </p>

        <p>
          These features are not generally available
          as part of the initial Portfolio Studio
          Early Access release.
        </p>

        <p>
          When AI features are made available,
          information submitted to those features
          may be processed by external AI service
          providers to generate responses.
        </p>

        <p>
          Our development implementation uses Groq
          for AI inference. Applicable AI processing
          practices will be reviewed and disclosed
          before these features become publicly
          available.
        </p>

        <p>
          Learn more:
          {" "}
          <a
            href="https://groq.com/privacy-policy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Groq Privacy Policy
          </a>
        </p>

        <p>
          Users should avoid submitting confidential
          documents or unnecessary sensitive personal
          information to AI-powered features.
        </p>
      </PrivacySection>

      {/* 07 — DATA SECURITY */}

      <PrivacySection index={6}>
        <p>
          We use technical and organizational measures
          intended to protect personal information
          against unauthorized access, alteration,
          disclosure and misuse.
        </p>

        <p>
          Our application includes security mechanisms
          such as:
        </p>

        <ul>
          <li>Password hashing.</li>

          <li>
            Token-based authentication and
            session management.
          </li>

          <li>
            Protected application routes and
            backend authorization checks.
          </li>

          <li>
            Account-based access restrictions.
          </li>

          <li>
            Image upload validation and
            file-size restrictions.
          </li>

          <li>
            Request validation and rate limiting.
          </li>
        </ul>

        <p>
          No internet-based service can guarantee
          absolute security. Users should protect
          their account credentials and notify
          our team if they suspect unauthorized access.
        </p>
      </PrivacySection>

      {/* 08 — DATA RETENTION */}

      <PrivacySection index={7}>
        <p>
          Personal information may be retained while
          your account remains active and as necessary
          to provide the services you use.
        </p>

        <p>
          Information may also be retained where
          reasonably necessary for security, legal
          obligations, dispute resolution and
          legitimate operational requirements.
        </p>

        <p>
          Removing a portfolio image from your
          portfolio does not necessarily result
          in immediate deletion of the underlying
          media file.
        </p>

        <p>
          Deletion from active systems, media storage,
          backups and third-party infrastructure
          may occur at different times.
        </p>

        <p>
          For information about requesting removal
          of your account or personal information,
          visit our
          {" "}
          <Link to="/data-deletion">
            Data Deletion page
          </Link>.
        </p>
      </PrivacySection>

      {/* 09 — PRIVACY RIGHTS */}

      <PrivacySection index={8}>
        <p>
          Depending on applicable law, you may
          have rights concerning your personal
          information.
        </p>

        <p>
          These may include the right to:
        </p>

        <ul>
          <li>
            Request access to information about
            the processing of your personal data.
          </li>

          <li>
            Request correction or updating of
            inaccurate information.
          </li>

          <li>
            Request deletion of personal information.
          </li>

          <li>
            Withdraw consent where processing
            is based on consent.
          </li>

          <li>
            Raise a grievance regarding the
            handling of personal information.
          </li>

          <li>
            Exercise other rights available
            under applicable data protection law.
          </li>
        </ul>

        <p>
          You may manage certain account and portfolio
          information directly through your account.
          For additional requests, contact our team.
        </p>

        <p>
          We may need to verify your identity before
          processing a request involving personal
          information.
        </p>
      </PrivacySection>

      {/* 10 — COOKIES AND LOCAL STORAGE */}

      <PrivacySection index={9}>
        <p>
          DevFolio-AI uses browser storage and
          authentication-related cookies to support
          account sessions and application functionality.
        </p>

        <p>
          Browser storage may contain authentication
          information, account information, preferences
          and locally saved portfolio drafts.
        </p>

        <p>
          Clearing browser storage may sign you out
          or remove locally saved information that
          has not been saved to your account.
        </p>

        <p>
          For additional information, please review
          our
          {" "}
          <Link to="/cookie-policy">
            Cookie Policy
          </Link>.
        </p>
      </PrivacySection>

      {/* 11 — CHILDREN'S PRIVACY */}

      <PrivacySection index={10}>
        <p>
          DevFolio-AI is intended for users aged
          18 years or older.
        </p>

        <p>
          We do not intend to collect personal
          information from children under the
          age of 18.
        </p>

        <p>
          If you believe that a child has provided
          personal information to DevFolio-AI,
          please contact our team so that we can
          investigate and take appropriate action.
        </p>
      </PrivacySection>

      {/* 12 — INTERNATIONAL PROCESSING */}

      <PrivacySection index={11}>
        <p>
          DevFolio-AI uses technology infrastructure
          and third-party service providers that
          may operate in different countries.
        </p>

        <p>
          As a result, personal information may
          be stored or processed outside your
          country of residence.
        </p>

        <p>
          International processing is subject to
          applicable legal requirements and the
          relevant service provider arrangements.
        </p>
      </PrivacySection>

      {/* 13 — POLICY CHANGES */}

      <PrivacySection index={12}>
        <p>
          We may update this Privacy Policy as
          DevFolio-AI evolves, introduces new
          functionality or changes its data
          processing practices.
        </p>

        <p>
          The updated policy will be made available
          on this page with a revised update date.
        </p>

        <p>
          Where required by applicable law,
          we will provide additional notice
          or obtain consent for relevant changes.
        </p>
      </PrivacySection>

      {/* 14 — CONTACT */}

      <PrivacySection index={13}>
        <p>
          If you have questions, concerns,
          privacy requests or grievances regarding
          your personal information, you may
          contact the DevFolio-AI team.
        </p>

        <p>
          <strong>Platform:</strong> DevFolio-AI
        </p>

        <p>
          <strong>Contact email:</strong>
          {" "}
          <a href="mailto:devfolioai.team@gmail.com">
            devfolioai.team@gmail.com
          </a>
        </p>

        <a
          className="df-legal-action"
          href="mailto:devfolioai.team@gmail.com?subject=Privacy%20Request"
        >
          <FiMail aria-hidden="true" />
          Contact Privacy Support
        </a>
      </PrivacySection>

    </LegalLayout>
  );
}

export default PrivacyPolicy;