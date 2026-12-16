import { Link } from "react-router-dom";
import { FiInfo, FiMail } from "react-icons/fi";

import LegalLayout from "./LegalLayout";

const sections = [
  { id: "introduction", title: "Introduction" },
  { id: "what-are-cookies", title: "What Are Cookies?" },
  { id: "essential-cookies", title: "Essential Cookies" },
  { id: "local-storage", title: "Browser Local Storage" },
  { id: "third-party", title: "Third-Party Technologies" },
  { id: "analytics", title: "Analytics and Advertising" },
  { id: "duration", title: "Storage Duration" },
  { id: "preferences", title: "Managing Your Preferences" },
  { id: "security", title: "Security and Privacy" },
  { id: "changes", title: "Changes to This Policy" },
  { id: "contact", title: "Contact Us" },
];

function CookieSection({ index, children }) {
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

function CookiePolicy() {
  return (
    <LegalLayout
      title="Cookie Policy"
      description="Learn how DevFolio-AI uses cookies, browser storage and related technologies to provide a functional and secure experience."
      lastUpdated="December 11, 2026"
      sections={sections}
    >

      {/* 01 — INTRODUCTION */}

      <CookieSection index={0}>
        <p>
          This Cookie Policy explains how DevFolio-AI
          uses cookies, browser local storage and
          similar technologies when you access
          our website and services.
        </p>

        <p>
          These technologies support essential
          platform functionality, authentication,
          account security and the portfolio
          creation experience.
        </p>

        <p>
          This policy should be read together with
          our
          {" "}
          <Link to="/privacy-policy">
            Privacy Policy
          </Link>
          {" "}
          and
          {" "}
          <Link to="/terms-of-service">
            Terms of Service
          </Link>.
        </p>

        <div className="df-legal-notice">
          <FiInfo aria-hidden="true" />

          <div>
            <strong>
              Early Access · V0.1
            </strong>

            <p>
              Our initial Early Access release
              focuses on essential account
              functionality and Portfolio Studio.
              This policy will be updated as
              additional technologies and
              features are introduced.
            </p>
          </div>
        </div>
      </CookieSection>

      {/* 02 — WHAT ARE COOKIES */}

      <CookieSection index={1}>
        <p>
          Cookies are small pieces of information
          stored by your web browser when you
          visit a website.
        </p>

        <p>
          They allow websites to maintain
          information between requests and
          support features such as account
          authentication, session management
          and user preferences.
        </p>

        <h3>Session Cookies</h3>

        <p>
          Session cookies are generally intended
          to remain available during a browser
          session, subject to browser settings
          and session restoration behavior.
        </p>

        <h3>Persistent Cookies</h3>

        <p>
          Persistent cookies may remain stored
          until their configured expiration
          date or until they are manually
          removed.
        </p>

        <h3>First-Party and Third-Party Cookies</h3>

        <p>
          First-party cookies are associated
          with the website or service you
          are accessing. Third-party cookies
          may be associated with external
          services integrated into a website.
        </p>
      </CookieSection>

      {/* 03 — ESSENTIAL COOKIES */}

      <CookieSection index={2}>
        <p>
          DevFolio-AI uses authentication-related
          cookies to support account access
          and session management.
        </p>

        <p>
          These technologies may be necessary
          for the operation of authenticated
          features.
        </p>

        <h3>Authentication and Session Management</h3>

        <ul>
          <li>
            Maintaining authenticated account
            sessions.
          </li>

          <li>
            Supporting access token renewal
            through refresh sessions.
          </li>

          <li>
            Managing access to protected
            application features.
          </li>

          <li>
            Supporting session expiration
            and account logout.
          </li>

          <li>
            Helping prevent unauthorized
            account access.
          </li>
        </ul>

        <p>
          Authentication-related cookies
          are intended for account functionality
          and security rather than advertising.
        </p>

        <div className="df-legal-notice">
          <FiInfo aria-hidden="true" />

          <div>
            <strong>
              Essential functionality
            </strong>

            <p>
              Blocking authentication cookies
              may prevent you from signing in,
              maintaining your session or
              accessing protected features
              such as Portfolio Studio.
            </p>
          </div>
        </div>
      </CookieSection>

      {/* 04 — BROWSER LOCAL STORAGE */}

      <CookieSection index={3}>
        <p>
          In addition to cookies, DevFolio-AI
          uses browser local storage to
          maintain selected application
          information on your device.
        </p>

        <p>
          Local storage differs from cookies
          because its contents are not
          automatically included in every
          HTTP request.
        </p>

        <h3>Authentication Information</h3>

        <p>
          Browser local storage may contain
          access tokens and account-related
          information used by the application
          to maintain its authentication state.
        </p>

        <h3>Portfolio Drafts</h3>

        <p>
          Portfolio Studio may store draft
          information locally to help preserve
          your work while editing a portfolio.
        </p>

        <p>
          Locally stored draft information
          may include:
        </p>

        <ul>
          <li>Portfolio profile information.</li>
          <li>Selected portfolio templates.</li>
          <li>Professional descriptions.</li>
          <li>Skills and project information.</li>
          <li>Education and work experience.</li>
          <li>Portfolio image references.</li>
          <li>Other unsaved portfolio changes.</li>
        </ul>

        <h3>Application Preferences</h3>

        <p>
          Browser storage may also be used
          to remember selected application
          preferences and interface settings
          where supported.
        </p>

        <div className="df-legal-notice">
          <FiInfo aria-hidden="true" />

          <div>
            <strong>
              Protect your unsaved work
            </strong>

            <p>
              Clearing browser storage may
              remove locally saved portfolio
              drafts. Save important changes
              to your account before clearing
              website data.
            </p>
          </div>
        </div>
      </CookieSection>

      {/* 05 — THIRD-PARTY TECHNOLOGIES */}

      <CookieSection index={4}>
        <p>
          DevFolio-AI integrates with external
          technology providers to support
          selected platform functionality.
        </p>

        <p>
          These providers may use cookies,
          browser storage or other technologies
          according to their own services
          and privacy practices.
        </p>

        <h3>Google Sign-In</h3>

        <p>
          If you use Google Sign-In, Google's
          authentication service may use
          cookies and related technologies
          to manage identity verification,
          authentication and security.
        </p>

        <p>
          Learn more:
          {" "}
          <a
            href="https://policies.google.com/technologies/cookies"
            target="_blank"
            rel="noopener noreferrer"
          >
            How Google uses cookies
          </a>
        </p>

        <h3>Cloudinary</h3>

        <p>
          Cloudinary provides media storage
          and delivery for portfolio photographs
          and project images.
        </p>

        <p>
          Loading images through external
          media infrastructure may involve
          processing technical request
          information necessary to deliver
          those images.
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

        <h3>Hosting and Infrastructure</h3>

        <p>
          Hosting and infrastructure providers
          may use technical mechanisms to
          support website delivery, security,
          availability and abuse prevention.
        </p>

        <h3>External Websites</h3>

        <p>
          Published portfolios may contain
          links to external websites such
          as GitHub, LinkedIn and personal
          websites.
        </p>

        <p>
          Those websites may use their own
          cookies and tracking technologies.
          Their practices are governed by
          their respective policies.
        </p>
      </CookieSection>

      {/* 06 — ANALYTICS AND ADVERTISING */}

      <CookieSection index={5}>
        <p>
          The initial DevFolio-AI Early Access
          release is designed to focus on
          essential platform functionality.
        </p>

        <p>
          If optional analytics, advertising
          cookies or similar tracking
          technologies are introduced,
          we will update this policy to
          explain their purposes and the
          relevant user choices.
        </p>

        <p>
          Where required by applicable law,
          consent will be requested before
          activating technologies that
          require such consent.
        </p>

        <p>
          Essential authentication and
          security technologies are treated
          separately from optional advertising
          and analytics technologies.
        </p>
      </CookieSection>

      {/* 07 — STORAGE DURATION */}

      <CookieSection index={6}>
        <p>
          The duration for which information
          remains stored depends on the
          technology being used, application
          configuration and browser settings.
        </p>

        <h3>Authentication Cookies</h3>

        <p>
          Authentication cookies remain
          available according to their
          configured expiration and
          session management settings.
        </p>

        <p>
          An authentication session may
          also become invalid before
          a cookie expires, for example
          following session revocation
          or applicable account security changes.
        </p>

        <h3>Local Storage</h3>

        <p>
          Browser local storage generally
          persists until the application
          removes the information, the user
          clears website data or the browser
          removes stored information.
        </p>

        <h3>Third-Party Storage</h3>

        <p>
          Storage durations associated with
          third-party services depend on
          their configurations, policies
          and applicable browser restrictions.
        </p>
      </CookieSection>

      {/* 08 — MANAGING PREFERENCES */}

      <CookieSection index={7}>
        <p>
          You can manage cookies and
          website storage through your
          browser settings.
        </p>

        <p>
          Depending on your browser,
          available controls may allow
          you to:
        </p>

        <ul>
          <li>
            View cookies and stored
            website information.
          </li>

          <li>
            Delete cookies associated
            with a specific website.
          </li>

          <li>
            Clear browser local storage.
          </li>

          <li>
            Restrict third-party cookies.
          </li>

          <li>
            Block selected websites
            from storing information.
          </li>

          <li>
            Configure browser privacy
            and tracking preferences.
          </li>
        </ul>

        <h3>Browser Privacy Controls</h3>

        <ul>
          <li>
            <a
              href="https://support.google.com/chrome/answer/95647"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Chrome
            </a>
          </li>

          <li>
            <a
              href="https://support.mozilla.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Mozilla Firefox
            </a>
          </li>

          <li>
            <a
              href="https://support.microsoft.com/microsoft-edge"
              target="_blank"
              rel="noopener noreferrer"
            >
              Microsoft Edge
            </a>
          </li>

          <li>
            <a
              href="https://support.apple.com/safari"
              target="_blank"
              rel="noopener noreferrer"
            >
              Apple Safari
            </a>
          </li>
        </ul>

        <p>
          Blocking or deleting essential
          website storage may affect
          authentication, session renewal
          and portfolio editing functionality.
        </p>

        <p>
          Clearing browser data does not
          automatically delete information
          already saved to your DevFolio-AI
          account.
        </p>

        <p>
          To request account or personal
          information removal, please
          visit our
          {" "}
          <Link to="/data-deletion">
            Data Deletion page
          </Link>.
        </p>
      </CookieSection>

      {/* 09 — SECURITY AND PRIVACY */}

      <CookieSection index={8}>
        <p>
          Authentication cookies and
          browser storage may contain
          information associated with
          your account session.
        </p>

        <p>
          We recommend taking reasonable
          precautions to protect your
          account and device.
        </p>

        <ul>
          <li>
            Avoid sharing authentication
            tokens or session information.
          </li>

          <li>
            Sign out when using shared
            or public computers.
          </li>

          <li>
            Keep your browser and
            operating system updated.
          </li>

          <li>
            Avoid installing untrusted
            browser extensions.
          </li>

          <li>
            Protect access to devices
            containing account information.
          </li>

          <li>
            Report suspected unauthorized
            account activity to our team.
          </li>
        </ul>

        <p>
          No browser storage mechanism
          can eliminate every security risk.
          Additional information about
          our data handling practices
          is available in our
          {" "}
          <Link to="/privacy-policy">
            Privacy Policy
          </Link>.
        </p>
      </CookieSection>

      {/* 10 — POLICY CHANGES */}

      <CookieSection index={9}>
        <p>
          We may update this Cookie Policy
          as DevFolio-AI introduces new
          features, changes infrastructure
          or modifies its use of browser
          technologies.
        </p>

        <p>
          Updated versions will be
          published on this page with
          a revised update date.
        </p>

        <p>
          Where required by applicable
          law, we will provide additional
          notice or request consent for
          relevant changes.
        </p>
      </CookieSection>

      {/* 11 — CONTACT */}

      <CookieSection index={10}>
        <p>
          If you have questions about
          cookies, browser storage,
          authentication technologies
          or your privacy preferences,
          please contact our team.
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
          href="mailto:devfolioai.team@gmail.com?subject=Cookie%20Policy%20Inquiry"
        >
          <FiMail aria-hidden="true" />
          Contact Privacy Support
        </a>
      </CookieSection>

    </LegalLayout>
  );
}

export default CookiePolicy;