import { Link } from "react-router-dom";
import { FiInfo, FiMail } from "react-icons/fi";

import LegalLayout from "./LegalLayout";

const sections = [
  { id: "introduction", title: "Introduction" },
  { id: "acceptance", title: "Acceptance of Terms" },
  { id: "eligibility", title: "Eligibility" },
  { id: "accounts", title: "User Accounts" },
  { id: "early-access", title: "Early Access Services" },
  { id: "acceptable-use", title: "Acceptable Use" },
  { id: "user-content", title: "User Content and Ownership" },
  { id: "public-portfolios", title: "Public Portfolios" },
  { id: "intellectual-property", title: "Intellectual Property" },
  { id: "ai-services", title: "Artificial Intelligence Services" },
  { id: "third-party", title: "Third-Party Services" },
  { id: "availability", title: "Service Availability" },
  { id: "termination", title: "Account Suspension and Termination" },
  { id: "disclaimer", title: "Disclaimers" },
  { id: "liability", title: "Limitation of Liability" },
  { id: "privacy", title: "Privacy and Data Protection" },
  { id: "governing-law", title: "Governing Law and Disputes" },
  { id: "changes", title: "Changes to These Terms" },
  { id: "contact", title: "Contact Us" },
];

function TermsSection({ index, children }) {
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

function TermsOfService() {
  return (
    <LegalLayout
      title="Terms of Service"
      description="Understand the terms, responsibilities and guidelines that apply when using DevFolio-AI."
      lastUpdated="December 11, 2026"
      sections={sections}
    >

      {/* 01 — INTRODUCTION */}

      <TermsSection index={0}>
        <p>
          Welcome to DevFolio-AI, a career development
          platform designed to help students, developers
          and job seekers build their professional
          identity and prepare for career opportunities.
        </p>

        <p>
          These Terms of Service govern your access
          to and use of the DevFolio-AI website,
          applications, features and related services.
        </p>

        <p>
          In these Terms, "DevFolio-AI", "we", "our"
          and "us" refer to the team operating the
          DevFolio-AI platform.
        </p>
      </TermsSection>

      {/* 02 — ACCEPTANCE */}

      <TermsSection index={1}>
        <p>
          By creating an account or using DevFolio-AI,
          you agree to these Terms of Service to the
          extent permitted by applicable law.
        </p>

        <p>
          Please read these Terms together with our
          {" "}
          <Link to="/privacy-policy">
            Privacy Policy
          </Link>
          {" "}
          before using the platform.
        </p>

        <p>
          If you do not agree to these Terms,
          please do not create an account or
          continue using the services.
        </p>
      </TermsSection>

      {/* 03 — ELIGIBILITY */}

      <TermsSection index={2}>
        <p>
          DevFolio-AI is intended for individuals
          who are at least 18 years of age and
          legally capable of agreeing to these Terms.
        </p>

        <p>
          By creating an account, you represent
          that you meet the applicable eligibility
          requirements.
        </p>

        <p>
          You must not create an account using
          false identity information or impersonate
          another person.
        </p>
      </TermsSection>

      {/* 04 — USER ACCOUNTS */}

      <TermsSection index={3}>
        <p>
          Certain DevFolio-AI features require
          you to create and maintain a user account.
        </p>

        <p>
          When creating and using an account,
          you are responsible for:
        </p>

        <ul>
          <li>
            Providing accurate account information.
          </li>

          <li>
            Maintaining the confidentiality of
            your login credentials.
          </li>

          <li>
            Using reasonable care to prevent
            unauthorized access to your account.
          </li>

          <li>
            Keeping your account information
            reasonably up to date.
          </li>

          <li>
            Informing our team if you suspect
            unauthorized account activity.
          </li>
        </ul>

        <p>
          You must not sell, transfer or provide
          unauthorized access to your account.
        </p>

        <p>
          We may require identity or email
          verification when reasonably necessary
          to protect account security.
        </p>
      </TermsSection>

      {/* 05 — EARLY ACCESS */}

      <TermsSection index={4}>
        <p>
          DevFolio-AI is being introduced through
          an Early Access release that allows
          users to experience selected platform
          features before the broader product launch.
        </p>

        <div className="df-legal-notice">
          <FiInfo aria-hidden="true" />

          <div>
            <strong>
              Early Access · V0.1
            </strong>

            <p>
              Portfolio Studio is the primary
              available product during the initial
              Early Access release. Additional
              career preparation and AI-powered
              features remain under development.
            </p>
          </div>
        </div>

        <h3>Available Features</h3>

        <ul>
          <li>Account creation and authentication.</li>
          <li>Personal dashboard and profile management.</li>
          <li>Professional portfolio creation.</li>
          <li>Available portfolio templates.</li>
          <li>Profile and project image uploads.</li>
          <li>Portfolio editing and preview.</li>
          <li>Public portfolio publishing.</li>
          <li>Portfolio management.</li>
        </ul>

        <h3>Early Access Limitations</h3>

        <ul>
          <li>
            Some features may be incomplete
            or unavailable.
          </li>

          <li>
            Features and interfaces may change
            during development.
          </li>

          <li>
            Temporary technical issues or
            service interruptions may occur.
          </li>

          <li>
            Features marked Coming Soon are
            not guaranteed to launch on a
            particular date.
          </li>
        </ul>

        <h3>Free Access</h3>

        <p>
          The initial Early Access release is
          provided without a subscription fee.
        </p>

        <p>
          Users are encouraged to maintain
          independent copies of important
          portfolio content and provide feedback
          about their experience.
        </p>
      </TermsSection>

      {/* 06 — ACCEPTABLE USE */}

      <TermsSection index={5}>
        <p>
          You agree to use DevFolio-AI lawfully,
          responsibly and in a manner that respects
          other users and third parties.
        </p>

        <p>
          You must not use the platform to:
        </p>

        <ul>
          <li>
            Upload unlawful, fraudulent, abusive
            or malicious content.
          </li>

          <li>
            Impersonate another person,
            organization or employer.
          </li>

          <li>
            Publish misleading professional
            qualifications or fabricated
            employment information.
          </li>

          <li>
            Upload content that infringes
            intellectual property or privacy rights.
          </li>

          <li>
            Distribute malware, harmful files
            or malicious links.
          </li>

          <li>
            Attempt to gain unauthorized access
            to accounts, databases or systems.
          </li>

          <li>
            Bypass authentication, authorization,
            upload restrictions or rate limits.
          </li>

          <li>
            Access restricted development
            features without authorization.
          </li>

          <li>
            Disrupt the availability, security
            or normal operation of the platform.
          </li>

          <li>
            Collect other users' personal
            information without authorization
            or another lawful basis.
          </li>

          <li>
            Use public portfolios for phishing,
            scams, spam or deceptive activities.
          </li>
        </ul>

        <p>
          We may investigate suspected misuse
          and take proportionate action to
          protect users and platform security.
        </p>
      </TermsSection>

      {/* 07 — USER CONTENT */}

      <TermsSection index={6}>
        <p>
          You retain the ownership rights you
          hold in the original content that you
          create or upload to DevFolio-AI.
        </p>

        <p>
          User content may include:
        </p>

        <ul>
          <li>Personal and professional biographies.</li>
          <li>Project descriptions and documentation.</li>
          <li>Photographs and project screenshots.</li>
          <li>Educational and employment information.</li>
          <li>Skills, certifications and achievements.</li>
          <li>Other portfolio-related information.</li>
        </ul>

        <h3>Permission to Provide the Service</h3>

        <p>
          By submitting content, you grant
          DevFolio-AI a limited, non-exclusive,
          royalty-free permission to store,
          process, reproduce, format and display
          that content as reasonably necessary
          to provide the services you request.
        </p>

        <p>
          This permission includes processing
          images through our media infrastructure
          and displaying portfolio content when
          you choose to publish it.
        </p>

        <p>
          This permission does not transfer
          ownership of your original content
          to DevFolio-AI.
        </p>

        <p>
          The permission ends when the relevant
          content is removed, except where
          temporary retention is reasonably
          necessary for backups, security,
          legal obligations or completion
          of deletion processes.
        </p>

        <h3>Your Responsibilities</h3>

        <p>
          You are responsible for ensuring
          that you have the necessary rights
          and permissions to upload and publish
          your content.
        </p>

        <p>
          Do not upload confidential employer
          information, copyrighted materials
          without permission or personal
          information belonging to others
          without a lawful basis.
        </p>
      </TermsSection>

      {/* 08 — PUBLIC PORTFOLIOS */}

      <TermsSection index={7}>
        <p>
          DevFolio-AI allows users to publish
          portfolios through publicly accessible
          portfolio URLs.
        </p>

        <p>
          When you publish a portfolio,
          you understand that:
        </p>

        <ul>
          <li>
            Visitors may access your portfolio
            without creating an account.
          </li>

          <li>
            Your portfolio URL may be shared
            by other people.
          </li>

          <li>
            Search engines may index
            published portfolio content.
          </li>

          <li>
            Visitors may copy or save
            publicly displayed information.
          </li>

          <li>
            Uploaded images may be accessible
            through their direct media URLs.
          </li>
        </ul>

        <div className="df-legal-notice">
          <FiInfo aria-hidden="true" />

          <div>
            <strong>
              Review before publishing
            </strong>

            <p>
              Only publish information you
              are comfortable making publicly
              available. Avoid including
              unnecessary sensitive or
              confidential personal information.
            </p>
          </div>
        </div>

        <p>
          You may unpublish or delete your
          portfolio through the available
          account tools.
        </p>

        <p>
          Removing a portfolio does not
          guarantee removal of copies already
          saved by visitors, search engines
          or other external services.
        </p>
      </TermsSection>

      {/* 09 — INTELLECTUAL PROPERTY */}

      <TermsSection index={8}>
        <p>
          The DevFolio-AI platform includes
          software, branding, interface designs,
          portfolio templates and other
          platform-related materials.
        </p>

        <p>
          These materials are owned by
          DevFolio-AI or their respective
          rights holders and may be protected
          by applicable intellectual property laws.
        </p>

        <p>
          Users receive a limited,
          non-exclusive permission to use
          the platform and its available
          templates for their intended purposes.
        </p>

        <p>
          Unless separately authorized,
          you must not:
        </p>

        <ul>
          <li>
            Redistribute proprietary platform
            materials as your own product.
          </li>

          <li>
            Resell proprietary portfolio
            templates without permission.
          </li>

          <li>
            Use DevFolio-AI branding to
            falsely suggest endorsement
            or official affiliation.
          </li>

          <li>
            Remove legally required
            ownership or attribution notices.
          </li>
        </ul>

        <p>
          Open-source software and
          third-party materials remain
          subject to their respective licenses.
          Nothing in these Terms limits rights
          granted under those licenses.
        </p>
      </TermsSection>

      {/* 10 — AI SERVICES */}

      <TermsSection index={9}>
        <p>
          DevFolio-AI is developing
          artificial intelligence features
          intended to support career
          preparation and professional development.
        </p>

        <p>
          These features are not generally
          available during the initial
          Portfolio Studio Early Access release.
        </p>

        <p>
          When AI-powered services become
          available, users should understand that:
        </p>

        <ul>
          <li>
            AI-generated information may
            contain inaccuracies or omissions.
          </li>

          <li>
            AI-generated career guidance
            should be independently reviewed.
          </li>

          <li>
            Generated resumes, interview
            responses and recommendations
            may require user corrections.
          </li>

          <li>
            AI services may rely on
            external technology providers.
          </li>

          <li>
            AI-generated results do not
            guarantee employment, interview
            success or professional outcomes.
          </li>
        </ul>

        <p>
          Additional feature-specific terms
          and privacy disclosures may be
          introduced before these services
          become publicly available.
        </p>
      </TermsSection>

      {/* 11 — THIRD-PARTY SERVICES */}

      <TermsSection index={10}>
        <p>
          DevFolio-AI relies on third-party
          services to provide infrastructure
          and selected platform functionality.
        </p>

        <p>
          These services may include:
        </p>

        <ul>
          <li>MongoDB Atlas for database infrastructure.</li>
          <li>Cloudinary for media storage and delivery.</li>
          <li>Google for optional account authentication.</li>
          <li>Hosting and email service providers.</li>
          <li>
            External AI providers for
            applicable development features.
          </li>
        </ul>

        <p>
          Third-party services may be
          subject to their own terms,
          policies and technical limitations.
        </p>

        <p>
          DevFolio-AI does not control
          external websites linked through
          user portfolios.
        </p>

        <p>
          Users should review the applicable
          terms and privacy policies when
          interacting directly with external services.
        </p>
      </TermsSection>

      {/* 12 — SERVICE AVAILABILITY */}

      <TermsSection index={11}>
        <p>
          We aim to provide a reliable
          and accessible platform.
          However, uninterrupted service
          availability cannot be guaranteed.
        </p>

        <p>
          The platform may experience
          interruptions due to:
        </p>

        <ul>
          <li>Scheduled maintenance.</li>
          <li>Software updates and improvements.</li>
          <li>Infrastructure or network failures.</li>
          <li>Third-party service interruptions.</li>
          <li>Security-related maintenance.</li>
          <li>Unexpected technical problems.</li>
        </ul>

        <p>
          We may modify, restrict or
          discontinue features when
          reasonably necessary for
          operational, security or
          legal reasons.
        </p>

        <p>
          Where reasonably practicable,
          we will provide notice of
          significant service changes.
        </p>
      </TermsSection>

      {/* 13 — TERMINATION */}

      <TermsSection index={12}>
        <p>
          Users may stop using DevFolio-AI
          at any time and request deletion
          of their account.
        </p>

        <p>
          We may restrict or suspend
          account access where reasonably
          necessary due to:
        </p>

        <ul>
          <li>Material violations of these Terms.</li>
          <li>Fraudulent or unlawful activity.</li>
          <li>Security threats or unauthorized access.</li>
          <li>Harmful or prohibited content.</li>
          <li>Applicable legal obligations.</li>
        </ul>

        <p>
          Where appropriate and legally
          permitted, we will provide notice
          of significant account restrictions
          and a means to contact our team
          regarding the decision.
        </p>

        <p>
          For account removal instructions,
          please visit our
          {" "}
          <Link to="/data-deletion">
            Data Deletion page
          </Link>.
        </p>
      </TermsSection>

      {/* 14 — DISCLAIMERS */}

      <TermsSection index={13}>
        <p>
          DevFolio-AI provides tools intended
          to support professional presentation
          and career development.
        </p>

        <p>
          The platform is not an employment
          agency and does not guarantee:
        </p>

        <ul>
          <li>Employment or internship opportunities.</li>
          <li>Recruiter responses.</li>
          <li>Interview selection or success.</li>
          <li>Specific salary or career outcomes.</li>
          <li>Search engine rankings.</li>
          <li>Professional certification or accreditation.</li>
        </ul>

        <p>
          To the extent permitted by
          applicable law, Early Access
          services are provided on an
          "as available" and "as is" basis.
        </p>

        <p>
          Nothing in these Terms excludes
          warranties or protections that
          cannot lawfully be excluded.
        </p>
      </TermsSection>

      {/* 15 — LIABILITY */}

      <TermsSection index={14}>
        <p>
          To the extent permitted by
          applicable law, DevFolio-AI is
          not responsible for indirect
          or consequential losses resulting
          from circumstances outside its
          reasonable control.
        </p>

        <p>
          This may include losses arising
          from external service interruptions,
          unauthorized third-party copying
          of publicly published content
          or reliance on unverified
          career recommendations.
        </p>

        <p>
          Users are encouraged to maintain
          independent copies of important
          information and review their
          content before publishing.
        </p>

        <p>
          Nothing in these Terms excludes
          or limits liability for fraud,
          wilful misconduct or any other
          liability that cannot lawfully
          be excluded or limited.
        </p>

        <p>
          Your statutory consumer and
          data protection rights remain
          unaffected.
        </p>
      </TermsSection>

      {/* 16 — PRIVACY */}

      <TermsSection index={15}>
        <p>
          The collection and processing
          of personal information through
          DevFolio-AI are described in
          our Privacy Policy.
        </p>

        <p>
          Additional information about
          browser storage, cookies and
          account deletion is available
          through our Legal Center.
        </p>

        <ul>
          <li>
            <Link to="/privacy-policy">
              Privacy Policy
            </Link>
          </li>

          <li>
            <Link to="/cookie-policy">
              Cookie Policy
            </Link>
          </li>

          <li>
            <Link to="/data-deletion">
              Data Deletion
            </Link>
          </li>
        </ul>
      </TermsSection>

      {/* 17 — GOVERNING LAW */}

      <TermsSection index={16}>
        <p>
          These Terms are intended to
          be governed by the applicable
          laws of India, subject to
          mandatory legal protections
          that may apply to users.
        </p>

        <p>
          If a dispute or concern arises,
          we encourage users to contact
          the DevFolio-AI team so that
          we can attempt to resolve
          the matter reasonably.
        </p>

        <p>
          Nothing in these Terms prevents
          users from exercising their
          statutory rights or approaching
          a competent court, consumer
          authority or regulatory body.
        </p>
      </TermsSection>

      {/* 18 — CHANGES */}

      <TermsSection index={17}>
        <p>
          We may update these Terms
          as DevFolio-AI develops,
          introduces new features or
          responds to legal and
          operational requirements.
        </p>

        <p>
          Updated Terms will be published
          on this page with a revised
          update date.
        </p>

        <p>
          Where required by applicable law,
          we will provide additional
          notice or request acceptance
          of material changes.
        </p>
      </TermsSection>

      {/* 19 — CONTACT */}

      <TermsSection index={18}>
        <p>
          If you have questions about
          these Terms, platform usage
          or your responsibilities as
          a DevFolio-AI user, please
          contact our team.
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
          href="mailto:devfolioai.team@gmail.com?subject=Terms%20of%20Service%20Inquiry"
        >
          <FiMail aria-hidden="true" />
          Contact Our Team
        </a>
      </TermsSection>

    </LegalLayout>
  );
}

export default TermsOfService;