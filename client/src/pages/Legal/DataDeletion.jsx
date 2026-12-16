import { Link } from "react-router-dom";

import {
  FiInfo,
  FiMail,
  FiAlertTriangle,
  FiUser,
} from "react-icons/fi";

import LegalLayout from "./LegalLayout";

const sections = [
  { id: "introduction", title: "Introduction" },
  { id: "deletion-options", title: "Data Deletion Options" },
  { id: "account-deletion", title: "Account Deletion" },
  { id: "portfolio-deletion", title: "Portfolio Deletion" },
  { id: "media-deletion", title: "Uploaded Media Deletion" },
  { id: "request-process", title: "How to Request Deletion" },
  { id: "verification", title: "Identity Verification" },
  { id: "deleted-information", title: "Information Subject to Deletion" },
  { id: "retained-information", title: "Information That May Be Retained" },
  { id: "processing-time", title: "Processing Your Request" },
  { id: "browser-storage", title: "Clearing Browser Storage" },
  { id: "third-party", title: "Third-Party Services" },
  { id: "contact", title: "Contact Us" },
];

function DeletionSection({ index, children }) {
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

function DataDeletion() {
  return (
    <LegalLayout
      title="Data Deletion"
      description="Understand how to manage, remove or request deletion of your personal information and DevFolio-AI account."
      lastUpdated="December 11, 2026"
      sections={sections}
    >

      {/* 01 — INTRODUCTION */}

      <DeletionSection index={0}>
        <p>
          DevFolio-AI recognizes the importance of
          allowing users to manage their personal
          information and exercise their applicable
          data protection rights.
        </p>

        <p>
          This page explains the available options
          for removing portfolio content, requesting
          account deletion and managing personal
          information associated with your account.
        </p>

        <p>
          For additional information about our
          data handling practices, please review
          our
          {" "}
          <Link to="/privacy-policy">
            Privacy Policy
          </Link>.
        </p>

        <div className="df-legal-notice">
          <FiInfo aria-hidden="true" />

          <div>
            <strong>
              Your information. Your choices.
            </strong>

            <p>
              You may manage your portfolio content
              through your account or contact our
              team to request deletion of personal
              information, subject to applicable law.
            </p>
          </div>
        </div>
      </DeletionSection>

      {/* 02 — DELETION OPTIONS */}

      <DeletionSection index={1}>
        <p>
          Depending on your requirements, you may
          choose to remove specific information
          or request deletion of your entire account.
        </p>

        <h3>Available Options</h3>

        <ul>
          <li>
            Edit or remove personal information
            from your portfolio.
          </li>

          <li>
            Remove profile photographs and
            project image references.
          </li>

          <li>
            Unpublish a publicly available
            portfolio.
          </li>

          <li>
            Delete individual portfolios.
          </li>

          <li>
            Request deletion of specific
            personal information.
          </li>

          <li>
            Request permanent account deletion.
          </li>
        </ul>

        <p>
          You do not need to delete your entire
          account if you only want to remove
          an individual portfolio or update
          specific information.
        </p>
      </DeletionSection>

      {/* 03 — ACCOUNT DELETION */}

      <DeletionSection index={2}>
        <p>
          If you no longer wish to use
          DevFolio-AI, you may request deletion
          of your account and associated
          personal information.
        </p>

        <p>
          If an account deletion option is
          available in your profile settings,
          you may use that option and follow
          the instructions provided.
        </p>

        <p>
          Alternatively, you can contact our
          support team using the email address
          associated with your account.
        </p>

        <div className="df-legal-notice">
          <FiAlertTriangle aria-hidden="true" />

          <div>
            <strong>
              Account deletion may be irreversible
            </strong>

            <p>
              Deleting your account may result
              in permanent loss of saved
              portfolios, profile information
              and access to associated features.
              Save independent copies of important
              information before proceeding.
            </p>
          </div>
        </div>

        <Link
          to="/profile"
          className="df-legal-action"
        >
          <FiUser aria-hidden="true" />
          Manage My Account
        </Link>
      </DeletionSection>

      {/* 04 — PORTFOLIO DELETION */}

      <DeletionSection index={3}>
        <p>
          You can manage individual portfolios
          without deleting your DevFolio-AI
          account.
        </p>

        <h3>Unpublishing a Portfolio</h3>

        <p>
          Unpublishing removes the portfolio
          from normal public access through
          DevFolio-AI while allowing you to
          retain and edit its saved content.
        </p>

        <h3>Deleting a Portfolio</h3>

        <p>
          To delete an individual portfolio:
        </p>

        <ol>
          <li>
            Sign in to your DevFolio-AI account.
          </li>

          <li>
            Navigate to My Portfolios.
          </li>

          <li>
            Locate the portfolio you want
            to remove.
          </li>

          <li>
            Select the available delete option.
          </li>

          <li>
            Review and confirm the deletion.
          </li>
        </ol>

        <p>
          Deleting a portfolio does not
          automatically delete your entire
          account or other saved portfolios.
        </p>

        <p>
          Previously published information
          may remain in external search engine
          caches or copies saved by other people.
        </p>

        <Link
          to="/my-portfolios"
          className="df-legal-action"
        >
          Manage My Portfolios
        </Link>
      </DeletionSection>

      {/* 05 — UPLOADED MEDIA */}

      <DeletionSection index={4}>
        <p>
          DevFolio-AI uses Cloudinary to store,
          optimize and deliver uploaded profile
          photographs and project images.
        </p>

        <p>
          You may remove image references from
          your portfolio through the available
          editing tools.
        </p>

        <p>
          Removing an image from a portfolio
          does not necessarily delete the
          underlying media file immediately.
        </p>

        <p>
          An image may remain stored when:
        </p>

        <ul>
          <li>
            It is still associated with another
            saved portfolio.
          </li>

          <li>
            Media cleanup has not yet been
            completed.
          </li>

          <li>
            Temporary retention is necessary
            for operational or legal reasons.
          </li>
        </ul>

        <p>
          Images may remain accessible through
          their direct delivery URLs until
          removal from the media service
          and applicable delivery caches.
        </p>

        <p>
          If you require removal of a specific
          uploaded image, please contact our
          team with sufficient information
          to identify the relevant media.
        </p>
      </DeletionSection>

      {/* 06 — REQUEST PROCESS */}

      <DeletionSection index={5}>
        <p>
          You may submit a personal information
          or account deletion request by
          contacting the DevFolio-AI team.
        </p>

        <h3>Step 1 — Contact Our Team</h3>

        <p>
          Send an email to
          {" "}
          <a href="mailto:devfolioai.team@gmail.com">
            devfolioai.team@gmail.com
          </a>
          {" "}
          using the email address associated
          with your account, where possible.
        </p>

        <h3>Step 2 — Describe Your Request</h3>

        <p>
          Include the following information:
        </p>

        <ul>
          <li>Your registered name.</li>

          <li>Your registered email address.</li>

          <li>
            Whether you want to delete your
            account, a specific portfolio,
            uploaded media or other personal
            information.
          </li>

          <li>
            Relevant portfolio usernames or
            URLs, if applicable.
          </li>
        </ul>

        <h3>Step 3 — Verify Your Identity</h3>

        <p>
          Our team may contact you to verify
          account ownership before processing
          your request.
        </p>

        <h3>Step 4 — Request Processing</h3>

        <p>
          Once the necessary verification
          is completed, we will review your
          request and take appropriate action
          in accordance with applicable law.
        </p>

        <a
          className="df-legal-action"
          href={
            "mailto:devfolioai.team@gmail.com" +
            "?subject=" +
            encodeURIComponent(
              "DevFolio-AI Data Deletion Request"
            ) +
            "&body=" +
            encodeURIComponent(
              "Hello DevFolio-AI Team,\n\n" +
              "I would like to request deletion of my personal information.\n\n" +
              "Registered Name:\n" +
              "Registered Email:\n" +
              "Type of Deletion Request:\n" +
              "Portfolio Username or URL (if applicable):\n" +
              "Additional Information:\n\n" +
              "Please let me know if further verification is required.\n\n" +
              "Thank you."
            )
          }
        >
          <FiMail aria-hidden="true" />
          Request Data Deletion
        </a>
      </DeletionSection>

      {/* 07 — IDENTITY VERIFICATION */}

      <DeletionSection index={6}>
        <p>
          To protect users against unauthorized
          deletion requests, we may need to
          verify that the person submitting
          a request is authorized to act
          on behalf of the relevant account.
        </p>

        <p>
          Verification may involve confirming
          access to the registered email
          address or using other appropriate
          account verification methods.
        </p>

        <div className="df-legal-notice">
          <FiAlertTriangle aria-hidden="true" />

          <div>
            <strong>
              Protect your account credentials
            </strong>

            <p>
              Never send your password, access
              token, refresh token or password
              reset link in a deletion request.
              Our team does not require your
              account password through email.
            </p>
          </div>
        </div>

        <p>
          If you no longer have access to
          your registered email address,
          contact our team to discuss
          available verification options.
        </p>
      </DeletionSection>

      {/* 08 — INFORMATION SUBJECT TO DELETION */}

      <DeletionSection index={7}>
        <p>
          Depending on the scope of your
          request and the information
          associated with your account,
          deletion may involve:
        </p>

        <ul>
          <li>
            Account profile information.
          </li>

          <li>
            Registered name and email address.
          </li>

          <li>
            Stored authentication information.
          </li>

          <li>
            Active account sessions.
          </li>

          <li>
            Saved portfolio records.
          </li>

          <li>
            Professional profile information.
          </li>

          <li>
            Project and education information.
          </li>

          <li>
            Associated uploaded media.
          </li>

          <li>
            Other account-associated records
            created through available features.
          </li>
        </ul>

        <p>
          The exact information removed
          depends on the nature of the
          request, applicable legal obligations
          and the relevant technical systems.
        </p>
      </DeletionSection>

      {/* 09 — RETAINED INFORMATION */}

      <DeletionSection index={8}>
        <p>
          Certain information may need to
          be retained where permitted or
          required by applicable law.
        </p>

        <p>
          This may include information
          reasonably necessary for:
        </p>

        <ul>
          <li>Compliance with legal obligations.</li>

          <li>
            Security investigations and
            fraud prevention.
          </li>

          <li>
            Resolution of existing disputes.
          </li>

          <li>
            Maintaining records of privacy
            and deletion requests.
          </li>

          <li>
            Temporary backup retention and
            disaster recovery processes.
          </li>
        </ul>

        <p>
          Information retained for these
          purposes should be limited to
          what is reasonably necessary
          and handled in accordance with
          applicable data protection requirements.
        </p>
      </DeletionSection>

      {/* 10 — PROCESSING TIME */}

      <DeletionSection index={9}>
        <p>
          We aim to review verified data
          deletion requests without
          unreasonable delay and within
          applicable legal time limits.
        </p>

        <p>
          Processing time may depend on:
        </p>

        <ul>
          <li>
            Completion of identity verification.
          </li>

          <li>
            The scope and complexity
            of the request.
          </li>

          <li>
            The number of associated
            portfolios and media files.
          </li>

          <li>
            Relevant third-party service
            processing requirements.
          </li>

          <li>
            Applicable legal obligations.
          </li>
        </ul>

        <p>
          Removal from active application
          systems, media infrastructure
          and backup systems may occur
          at different times.
        </p>

        <p>
          Our team will communicate the
          outcome of your request and
          any relevant limitations where
          appropriate.
        </p>
      </DeletionSection>

      {/* 11 — BROWSER STORAGE */}

      <DeletionSection index={10}>
        <p>
          DevFolio-AI uses browser storage
          for authentication, application
          functionality and locally saved
          portfolio drafts.
        </p>

        <p>
          You may remove locally stored
          information through your browser's
          website data and privacy settings.
        </p>

        <p>
          Before clearing browser storage,
          save any important portfolio
          changes to your account.
        </p>

        <p>
          Clearing browser storage may:
        </p>

        <ul>
          <li>Sign you out of your account.</li>

          <li>
            Remove locally saved portfolio
            drafts.
          </li>

          <li>
            Reset application preferences.
          </li>
        </ul>

        <p>
          Clearing browser storage does not
          automatically delete your account
          or information stored in our
          application database.
        </p>

        <p>
          Learn more in our
          {" "}
          <Link to="/cookie-policy">
            Cookie Policy
          </Link>.
        </p>
      </DeletionSection>

      {/* 12 — THIRD-PARTY SERVICES */}

      <DeletionSection index={11}>
        <p>
          DevFolio-AI uses external service
          providers to support database
          infrastructure, media storage,
          authentication and website delivery.
        </p>

        <p>
          Where applicable, deletion requests
          may involve removing information
          from these service providers in
          accordance with their technical
          processes and applicable obligations.
        </p>

        <h3>Google Sign-In</h3>

        <p>
          Deleting your DevFolio-AI account
          does not delete your Google account.
        </p>

        <p>
          You may separately manage your
          Google account connections through
          Google's account settings.
        </p>

        <p>
          <a
            href="https://myaccount.google.com/connections"
            target="_blank"
            rel="noopener noreferrer"
          >
            Manage Google Account Connections
          </a>
        </p>

        <h3>External Copies</h3>

        <p>
          DevFolio-AI may not be able to
          directly remove information
          previously copied by external
          websites, search engines or
          other individuals.
        </p>

        <p>
          You may need to contact the
          relevant external service to
          request removal of such copies.
        </p>
      </DeletionSection>

      {/* 13 — CONTACT */}

      <DeletionSection index={12}>
        <p>
          If you have questions about
          personal information removal,
          portfolio deletion or account
          deletion, please contact our team.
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

        <p>
          <strong>Recommended email subject:</strong>
          {" "}
          DevFolio-AI Data Deletion Request
        </p>

        <a
          className="df-legal-action"
          href="mailto:devfolioai.team@gmail.com?subject=DevFolio-AI%20Data%20Deletion%20Request"
        >
          <FiMail aria-hidden="true" />
          Contact Data Deletion Support
        </a>
      </DeletionSection>

    </LegalLayout>
  );
}

export default DataDeletion;