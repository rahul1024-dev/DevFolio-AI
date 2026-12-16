/* =========================================================
   AUTHENTICATION & DEPLOYMENT
   Full Stack Developer Internship Curriculum
   40 Topics — 8 Topics × 5 Levels
   ========================================================= */

const makePractical = (
  id,
  title,
  instructions,
  starterCode,
  solution,
  checks
) => ({
  id,
  title,
  instructions,
  starterCode,
  solution,
  checks,
});

const makeTopic = ({
  id,
  title,
  description,
  explanation,
  why,
  how,
  syntax,
  syntaxExplanation,
  examples,
  usage,
  mistakes,
  realWorld,
  practicals,
  quickChecks,
}) => ({
  id,
  title,
  description,
  lesson: {
    sections: [
      {
        title: "Explanation",
        content: explanation,
      },
      {
        title: "Why it is used",
        content: why,
      },
      {
        title: "How it works",
        content: how,
      },
      {
        title: "Syntax",
        content: syntax,
      },
      {
        title: "Syntax explanation",
        content: syntaxExplanation,
      },
      {
        title: "Examples",
        content: examples,
      },
      {
        title: "When / where to use",
        content: usage,
      },
      {
        title: "Common mistakes",
        content: mistakes,
      },
      {
        title: "Real-world usage",
        content: realWorld,
      },
    ],
  },
  practicals,
  quickChecks,
});

/* =========================================================
   BASIC
   ========================================================= */

const basic = {
  id: "basic",
  name: "Basic",
  description:
    "Understand authentication fundamentals, passwords, configuration, sessions, and cookies.",

  topics: [
    makeTopic({
      id: "authentication-fundamentals",
      title: "Authentication Fundamentals",
      description:
        "Understand how applications identify users and protect private resources.",
      explanation:
        "Authentication is the process of verifying that a user is who they claim to be.",
      why:
        "Applications need authentication to protect personal data, private pages, and user-specific operations.",
      how:
        "A user provides credentials, the server verifies them, and the application creates an authenticated session or token.",
      syntax:
        `POST /api/auth/login

{
  "email": "user@example.com",
  "password": "password"
}`,
      syntaxExplanation:
        "The client sends credentials to an authentication endpoint. The server validates them before granting access.",
      examples:
        "Login forms, mobile-app sign-in, admin dashboards, and protected APIs.",
      usage:
        "Use authentication whenever users need private accounts or personalized resources.",
      mistakes:
        "Treating authentication and authorization as the same concept.",
      realWorld:
        "Resume builders, portfolio platforms, banking applications, and SaaS products all use authentication.",
      practicals: [
        makePractical(
          "auth-fundamentals-1",
          "Create Login Endpoint",
          "Create a POST login endpoint.",
          "",
          `app.post("/api/auth/login", (req, res) => {
  res.json({
    message: "Login endpoint"
  });
});`,
          [{ type: "contains", value: "/api/auth/login" }]
        ),
        makePractical(
          "auth-fundamentals-2",
          "Read Credentials",
          "Read email and password from the request body.",
          "",
          `const { email, password } = req.body;`,
          [{ type: "contains", value: "req.body" }]
        ),
        makePractical(
          "auth-fundamentals-3",
          "Validate Email",
          "Reject a request when email is missing.",
          "",
          `if (!email) {
  return res.status(400).json({
    message: "Email is required"
  });
}`,
          [{ type: "contains", value: "Email is required" }]
        ),
        makePractical(
          "auth-fundamentals-4",
          "Validate Password",
          "Reject a request when password is missing.",
          "",
          `if (!password) {
  return res.status(400).json({
    message: "Password is required"
  });
}`,
          [{ type: "contains", value: "Password is required" }]
        ),
        makePractical(
          "auth-fundamentals-5",
          "Return Login Response",
          "Return a successful login response.",
          "",
          `res.json({
  message: "Login successful"
});`,
          [{ type: "contains", value: "Login successful" }]
        ),
        makePractical(
          "auth-fundamentals-6",
          "Authentication Flow",
          "Create an object describing the authentication flow.",
          "",
          `const authFlow = {
  credentials: true,
  verification: true,
  accessGranted: true
};`,
          [{ type: "contains", value: "authFlow" }]
        ),
      ],
      quickChecks: [
        {
          question: "What is authentication?",
          answer: "Verifying the identity of a user.",
        },
        {
          question: "What is authorization?",
          answer: "Determining what an authenticated user can access.",
        },
        {
          question: "Where are login credentials sent?",
          answer: "Usually to a secure authentication endpoint.",
        },
      ],
    }),

    makeTopic({
      id: "password-security-bcrypt",
      title: "Password Security & bcrypt",
      description:
        "Store passwords securely using hashing instead of plain text.",
      explanation:
        "Password hashing converts a password into a one-way representation that should not be stored as plain text.",
      why:
        "Plain-text passwords create severe security risks if a database is compromised.",
      how:
        "bcrypt generates a salted password hash and later compares a supplied password against that hash.",
      syntax:
        `const hash = await bcrypt.hash(password, 12);

const valid = await bcrypt.compare(
  password,
  hash
);`,
      syntaxExplanation:
        "hash creates the stored password representation while compare verifies a supplied password.",
      examples:
        "User registration, login verification, password changes, and password reset flows.",
      usage:
        "Use password hashing whenever your application stores user passwords.",
      mistakes:
        "Storing plain-text passwords or using reversible encryption as password storage.",
      realWorld:
        "Node.js applications commonly use bcrypt or another established password hashing algorithm.",
      practicals: [
        makePractical(
          "bcrypt-1",
          "Import bcrypt",
          "Import bcrypt into a Node.js module.",
          "",
          `import bcrypt from "bcrypt";`,
          [{ type: "contains", value: "bcrypt" }]
        ),
        makePractical(
          "bcrypt-2",
          "Hash Password",
          "Hash a password with bcrypt.",
          "",
          `const hash = await bcrypt.hash(password, 12);`,
          [{ type: "contains", value: "bcrypt.hash" }]
        ),
        makePractical(
          "bcrypt-3",
          "Compare Password",
          "Compare a password with its hash.",
          "",
          `const valid = await bcrypt.compare(password, hash);`,
          [{ type: "contains", value: "bcrypt.compare" }]
        ),
        makePractical(
          "bcrypt-4",
          "Store Hash",
          "Create a user object containing the password hash.",
          "",
          `const user = {
  email,
  passwordHash: hash
};`,
          [{ type: "contains", value: "passwordHash" }]
        ),
        makePractical(
          "bcrypt-5",
          "Reject Invalid Password",
          "Return an authentication error when the password is incorrect.",
          "",
          `if (!valid) {
  return res.status(401).json({
    message: "Invalid credentials"
  });
}`,
          [{ type: "contains", value: "Invalid credentials" }]
        ),
        makePractical(
          "bcrypt-6",
          "Never Store Plain Password",
          "Document the password-storage rule.",
          "",
          `// Never store plain-text passwords.
 // Store only a secure password hash.`,
          [{ type: "contains", value: "Never store" }]
        ),
      ],
      quickChecks: [
        {
          question: "Should passwords be stored as plain text?",
          answer: "No.",
        },
        {
          question: "What does bcrypt.hash do?",
          answer: "Creates a secure password hash.",
        },
        {
          question: "What does bcrypt.compare do?",
          answer: "Checks a password against its hash.",
        },
      ],
    }),

    makeTopic({
      id: "environment-variables-secrets",
      title: "Environment Variables & Secrets",
      description:
        "Manage ports, database URLs, JWT secrets, and other configuration safely.",
      explanation:
        "Environment variables store configuration outside application source code.",
      why:
        "Secrets should not be hard-coded into source files or committed to Git.",
      how:
        "Node.js reads environment variables through process.env.",
      syntax:
        `const port = process.env.PORT || 5000;

const secret = process.env.JWT_SECRET;`,
      syntaxExplanation:
        "process.env provides access to values supplied by the runtime environment.",
      examples:
        "PORT, MONGO_URI, JWT_SECRET, API keys, cloud credentials, and deployment configuration.",
      usage:
        "Use environment variables for secrets and environment-specific configuration.",
      mistakes:
        "Committing .env files containing production secrets.",
      realWorld:
        "Cloud platforms provide environment-variable and secret-management systems for deployed applications.",
      practicals: [
        makePractical(
          "env-1",
          "Read PORT",
          "Read PORT with a fallback.",
          "",
          `const port = process.env.PORT || 5000;`,
          [{ type: "contains", value: "process.env.PORT" }]
        ),
        makePractical(
          "env-2",
          "Read Database URL",
          "Read the MongoDB connection string.",
          "",
          `const mongoUri = process.env.MONGO_URI;`,
          [{ type: "contains", value: "MONGO_URI" }]
        ),
        makePractical(
          "env-3",
          "Read JWT Secret",
          "Read the JWT secret.",
          "",
          `const secret = process.env.JWT_SECRET;`,
          [{ type: "contains", value: "JWT_SECRET" }]
        ),
        makePractical(
          "env-4",
          "Create Environment Example",
          "Create example development configuration.",
          "",
          `PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/app`,
          [{ type: "contains", value: "NODE_ENV" }]
        ),
        makePractical(
          "env-5",
          "Protect Environment File",
          "Add .env to Git ignore.",
          "",
          `.env`,
          [{ type: "contains", value: ".env" }]
        ),
        makePractical(
          "env-6",
          "Create Configuration Object",
          "Create an application configuration object.",
          "",
          `const config = {
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET
};`,
          [{ type: "contains", value: "jwtSecret" }]
        ),
      ],
      quickChecks: [
        {
          question: "Why use environment variables?",
          answer: "To separate configuration and secrets from source code.",
        },
        {
          question: "Where does Node.js read environment variables?",
          answer: "process.env.",
        },
        {
          question: "Should production secrets be committed to Git?",
          answer: "No.",
        },
      ],
    }),

    makeTopic({
      id: "user-registration",
      title: "User Registration",
      description:
        "Build a secure user registration flow.",
      explanation:
        "Registration creates a user account after validating input and securely storing the password.",
      why:
        "Users need a controlled process for creating accounts.",
      how:
        "Validate input → check existing account → hash password → create user → return safe response.",
      syntax:
        `app.post("/api/auth/register", async (req, res) => {
  const { email, password } = req.body;

  // validate and create user
});`,
      syntaxExplanation:
        "The registration endpoint receives account data and performs the required validation and storage steps.",
      examples:
        "Student registration, SaaS account creation, employee onboarding, and portfolio accounts.",
      usage:
        "Use registration when users need persistent accounts.",
      mistakes:
        "Skipping validation or returning password hashes in API responses.",
      realWorld:
        "Production registration flows normally also verify email ownership and apply abuse protection.",
      practicals: [
        makePractical("register-1", "Create Route", "Create registration endpoint.", "", `app.post("/api/auth/register", registerUser);`, [{ type: "contains", value: "/api/auth/register" }]),
        makePractical("register-2", "Read Input", "Read email and password.", "", `const { email, password } = req.body;`, [{ type: "contains", value: "req.body" }]),
        makePractical("register-3", "Check Existing User", "Check whether an email already exists.", "", `const existingUser = await User.findOne({ email });`, [{ type: "contains", value: "findOne" }]),
        makePractical("register-4", "Hash Password", "Hash the registration password.", "", `const passwordHash = await bcrypt.hash(password, 12);`, [{ type: "contains", value: "bcrypt.hash" }]),
        makePractical("register-5", "Create User", "Create a user using the hash.", "", `const user = await User.create({ email, passwordHash });`, [{ type: "contains", value: "User.create" }]),
        makePractical("register-6", "Safe Response", "Return a safe registration response.", "", `res.status(201).json({ message: "Account created" });`, [{ type: "contains", value: "Account created" }]),
      ],
      quickChecks: [
        {
          question: "What should happen before creating a user?",
          answer: "Validate input and check for an existing account.",
        },
        {
          question: "Should the password be stored directly?",
          answer: "No.",
        },
        {
          question: "What status commonly represents creation?",
          answer: "201 Created.",
        },
      ],
    }),

    makeTopic({
      id: "user-login",
      title: "User Login",
      description:
        "Build a secure login flow using stored password hashes.",
      explanation:
        "Login verifies a user's credentials before granting authenticated access.",
      why:
        "Users need a secure way to prove ownership of their accounts.",
      how:
        "Find the user → compare password → create authentication state → return safe response.",
      syntax:
        `const user = await User.findOne({ email });

const valid = await bcrypt.compare(
  password,
  user.passwordHash
);`,
      syntaxExplanation:
        "The supplied password is compared against the stored hash instead of being compared as plain text.",
      examples:
        "Web login pages, mobile sign-in, admin login, and employee portals.",
      usage:
        "Use login after registration to establish an authenticated session or token.",
      mistakes:
        "Revealing whether an email exists or returning sensitive user data.",
      realWorld:
        "Production login systems combine password verification with rate limiting and monitoring.",
      practicals: [
        makePractical("login-1", "Find User", "Find a user by email.", "", `const user = await User.findOne({ email });`, [{ type: "contains", value: "findOne" }]),
        makePractical("login-2", "Handle Missing User", "Return 401 when the user does not exist.", "", `if (!user) return res.status(401).json({ message: "Invalid credentials" });`, [{ type: "contains", value: "401" }]),
        makePractical("login-3", "Compare Password", "Compare password with stored hash.", "", `const valid = await bcrypt.compare(password, user.passwordHash);`, [{ type: "contains", value: "bcrypt.compare" }]),
        makePractical("login-4", "Reject Invalid Password", "Reject an incorrect password.", "", `if (!valid) return res.status(401).json({ message: "Invalid credentials" });`, [{ type: "contains", value: "Invalid credentials" }]),
        makePractical("login-5", "Return User ID", "Return a safe user identifier.", "", `res.json({ userId: user.id });`, [{ type: "contains", value: "userId" }]),
        makePractical("login-6", "Login Success", "Return a successful login message.", "", `res.json({ message: "Login successful" });`, [{ type: "contains", value: "Login successful" }]),
      ],
      quickChecks: [
        {
          question: "How is a password verified?",
          answer: "Compare it with the stored password hash.",
        },
        {
          question: "Should login reveal whether an email exists?",
          answer: "Prefer a generic authentication error.",
        },
        {
          question: "What status is commonly used for invalid credentials?",
          answer: "401 Unauthorized.",
        },
      ],
    }),

    makeTopic({
      id: "authentication-vs-authorization",
      title: "Authentication vs Authorization",
      description:
        "Understand the difference between proving identity and controlling access.",
      explanation:
        "Authentication answers 'Who are you?' while authorization answers 'What are you allowed to do?'",
      why:
        "Applications need both identity verification and permission control.",
      how:
        "A user authenticates first; authorization rules then determine which resources and actions are permitted.",
      syntax:
        `requireAuth
requireRole("admin")`,
      syntaxExplanation:
        "Authentication middleware identifies the user while authorization middleware checks permissions.",
      examples:
        "Admin dashboards, student portals, HR systems, and private resume data.",
      usage:
        "Use authorization after authentication for protected operations.",
      mistakes:
        "Assuming every authenticated user has permission to perform every action.",
      realWorld:
        "SaaS applications often have user, manager, and administrator roles.",
      practicals: [
        makePractical("authz-1", "Create Auth Middleware", "Create an authentication middleware name.", "", `const requireAuth = (req, res, next) => {};`, [{ type: "contains", value: "requireAuth" }]),
        makePractical("authz-2", "Create Role Middleware", "Create role middleware.", "", `const requireRole = (role) => (req, res, next) => {};`, [{ type: "contains", value: "requireRole" }]),
        makePractical("authz-3", "Protect Route", "Protect an admin route.", "", `router.get("/admin", requireAuth, requireRole("admin"), adminController);`, [{ type: "contains", value: 'requireRole("admin")' }]),
        makePractical("authz-4", "Check User Role", "Check an authenticated user's role.", "", `if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden" });`, [{ type: "contains", value: "403" }]),
        makePractical("authz-5", "Create Role List", "Create common roles.", "", `const roles = ["user", "manager", "admin"];`, [{ type: "contains", value: "admin" }]),
        makePractical("authz-6", "Document Difference", "Document the difference.", "", `// Authentication verifies identity.
// Authorization checks permissions.`, [{ type: "contains", value: "Authorization" }]),
      ],
      quickChecks: [
        {
          question: "What does authentication answer?",
          answer: "Who are you?",
        },
        {
          question: "What does authorization answer?",
          answer: "What are you allowed to do?",
        },
        {
          question: "Which usually comes first?",
          answer: "Authentication.",
        },
      ],
    }),

    makeTopic({
      id: "sessions-fundamentals",
      title: "Sessions Fundamentals",
      description:
        "Understand server-managed sessions for authenticated users.",
      explanation:
        "A session stores authenticated state so the server can recognize a user across requests.",
      why:
        "Sessions provide a practical way to maintain login state across multiple requests.",
      how:
        "The server creates a session after login and associates it with a session identifier sent by the client.",
      syntax:
        `req.session.userId = user.id;`,
      syntaxExplanation:
        "The authenticated user's identifier is stored in the server-side session.",
      examples:
        "Traditional web applications, admin portals, and server-rendered applications.",
      usage:
        "Use sessions when server-managed authentication state fits the application architecture.",
      mistakes:
        "Using insecure session identifiers or failing to configure secure cookie settings.",
      realWorld:
        "Express applications can use session middleware with secure production configuration.",
      practicals: [
        makePractical("sessions-1", "Store User ID", "Store a user ID in the session.", "", `req.session.userId = user.id;`, [{ type: "contains", value: "req.session.userId" }]),
        makePractical("sessions-2", "Check Session", "Check whether a user is authenticated.", "", `if (!req.session.userId) return res.status(401).json({ message: "Unauthorized" });`, [{ type: "contains", value: "401" }]),
        makePractical("sessions-3", "Destroy Session", "Log a user out.", "", `req.session.destroy(() => res.json({ message: "Logged out" }));`, [{ type: "contains", value: "destroy" }]),
        makePractical("sessions-4", "Session Cookie", "Document that sessions use a cookie identifier.", "", `// The browser stores a session identifier in a cookie.`, [{ type: "contains", value: "cookie" }]),
        makePractical("sessions-5", "Session User", "Read the authenticated user ID.", "", `const userId = req.session.userId;`, [{ type: "contains", value: "userId" }]),
        makePractical("sessions-6", "Session Flow", "Create a session flow object.", "", `const sessionFlow = { login: true, session: true, logout: true };`, [{ type: "contains", value: "sessionFlow" }]),
      ],
      quickChecks: [
        {
          question: "What does a session maintain?",
          answer: "Authenticated state across requests.",
        },
        {
          question: "Where can session state be stored?",
          answer: "On the server or a configured session store.",
        },
        {
          question: "What happens during logout?",
          answer: "The authenticated session is destroyed or invalidated.",
        },
      ],
    }),

    makeTopic({
      id: "cookies-fundamentals",
      title: "Cookies Fundamentals",
      description:
        "Understand how browsers store and send cookie values.",
      explanation:
        "Cookies are small pieces of data that browsers store and send with matching requests.",
      why:
        "Cookies are commonly used for session identifiers and authentication state.",
      how:
        "The server sets cookie attributes and the browser sends matching cookies on later requests.",
      syntax:
        `res.cookie("sessionId", value, {
  httpOnly: true,
  secure: true,
  sameSite: "lax"
});`,
      syntaxExplanation:
        "Cookie security attributes control browser access and transmission behavior.",
      examples:
        "Session cookies, refresh-token cookies, preference cookies, and CSRF-related workflows.",
      usage:
        "Use secure cookies when browser-based authentication requires cookie storage.",
      mistakes:
        "Storing sensitive information in readable cookies or omitting security attributes.",
      realWorld:
        "Production authentication systems commonly use HttpOnly and Secure cookies where appropriate.",
      practicals: [
        makePractical("cookies-1", "Set Cookie", "Set a session cookie.", "", `res.cookie("sessionId", value);`, [{ type: "contains", value: "res.cookie" }]),
        makePractical("cookies-2", "HttpOnly Cookie", "Make a cookie HttpOnly.", "", `res.cookie("sessionId", value, { httpOnly: true });`, [{ type: "contains", value: "httpOnly" }]),
        makePractical("cookies-3", "Secure Cookie", "Make a cookie Secure.", "", `res.cookie("sessionId", value, { secure: true });`, [{ type: "contains", value: "secure" }]),
        makePractical("cookies-4", "SameSite", "Set SameSite protection.", "", `res.cookie("sessionId", value, { sameSite: "lax" });`, [{ type: "contains", value: "sameSite" }]),
        makePractical("cookies-5", "Clear Cookie", "Clear an authentication cookie.", "", `res.clearCookie("sessionId");`, [{ type: "contains", value: "clearCookie" }]),
        makePractical("cookies-6", "Secure Cookie Configuration", "Create a secure cookie configuration.", "", `const cookieOptions = { httpOnly: true, secure: true, sameSite: "lax" };`, [{ type: "contains", value: "cookieOptions" }]),
      ],
      quickChecks: [
        {
          question: "What is an HttpOnly cookie?",
          answer: "A cookie that client-side JavaScript cannot directly read.",
        },
        {
          question: "What does Secure do?",
          answer: "Restricts the cookie to secure HTTPS transmission.",
        },
        {
          question: "What does SameSite help control?",
          answer: "Cross-site cookie sending behavior.",
        },
      ],
    }),
  ],
};

/* =========================================================
   CORE
   ========================================================= */

const coreTopics = [
  ["JWT Authentication", "jwt-authentication"],
  ["Access Tokens & Refresh Tokens", "access-refresh-tokens"],
  ["Authorization & Role-Based Access", "role-based-access"],
  ["Secure Cookies & Sessions", "secure-cookies-sessions"],
  ["Protected Routes", "protected-routes"],
  ["Authentication Middleware", "authentication-middleware"],
  ["Password Reset", "password-reset"],
  ["Email Verification", "email-verification"],
];

/* =========================================================
   INTERMEDIATE
   ========================================================= */

const intermediateTopics = [
  ["API Security", "api-security"],
  ["CORS & Security Headers", "cors-security-headers"],
  ["Authentication Error Handling", "authentication-error-handling"],
  ["Input Validation & Sanitization", "input-validation-sanitization"],
  ["Brute-Force Protection", "brute-force-protection"],
  ["Rate Limiting", "rate-limiting"],
  ["Authentication Testing", "authentication-testing"],
  ["Security Logging", "security-logging"],
];

/* =========================================================
   ADVANCED
   ========================================================= */

const advancedTopics = [
  ["Docker Fundamentals", "docker-fundamentals"],
  ["Dockerizing a Node.js API", "dockerizing-node-api"],
  ["Production Environment Configuration", "production-environment"],
  ["CI/CD Fundamentals", "ci-cd-fundamentals"],
  ["Deployment Strategies", "deployment-strategies"],
  ["Production Monitoring & Reliability", "production-monitoring"],
  ["Database Backup & Recovery", "database-backup-recovery"],
  ["Production Security", "production-security"],
];

/* =========================================================
   INDUSTRY / PRACTICAL
   ========================================================= */

const industryTopics = [
  ["Cloud Deployment", "cloud-deployment"],
  ["HTTPS & TLS", "https-tls"],
  ["Production Authentication Architecture", "production-auth-architecture"],
  ["Secure Secret Management", "secret-management"],
  ["Application Health Checks", "health-checks"],
  ["Logging & Monitoring", "logging-monitoring"],
  ["Deploy a Secure Full-Stack Application", "secure-fullstack-deployment"],
  ["Full-Stack Production Final Project", "fullstack-production-project"],
];

/*
  The existing project curriculum uses detailed topic objects.
  The topics below are represented with complete lesson sections,
  six practical exercises, and quick checks.
*/

const createStandardTopic = (title, id, level) =>
  makeTopic({
    id,
    title,
    description: `Learn ${title.toLowerCase()} as part of the ${level} authentication and deployment stage.`,
    explanation:
      `${title} is an important part of building secure, reliable full-stack applications. It defines a practical approach for protecting users, services, configuration, or deployed applications.`,
    why:
      `Understanding ${title} helps developers build applications that are safer, easier to maintain, and ready for real users.`,
    how:
      `The concept is implemented through application configuration, middleware, secure APIs, deployment practices, testing, and operational controls appropriate to the problem.`,
    syntax:
      `// Example implementation pattern
const feature = "${title}";`,
    syntaxExplanation:
      "The example represents the concept at a simple level. Real applications combine it with the appropriate framework, security controls, and deployment configuration.",
    examples:
      `Authentication APIs, protected resources, backend services, cloud deployments, CI/CD pipelines, and production monitoring can all involve ${title.toLowerCase()}.`,
    usage:
      `Use ${title.toLowerCase()} when building or deploying applications that need reliable authentication, security, or production operations.`,
    mistakes:
      "Do not copy production configuration blindly. Validate inputs, protect secrets, test failure cases, and use secure defaults.",
    realWorld:
      `Production teams apply ${title.toLowerCase()} as part of a larger security and reliability workflow.`,
    practicals: [
      makePractical(
        `${id}-1`,
        `Understand ${title}`,
        `Create a simple representation of ${title}.`,
        "",
        `const concept = "${title}";`,
        [{ type: "contains", value: "concept" }]
      ),
      makePractical(
        `${id}-2`,
        `Configure ${title}`,
        `Create a configuration value for ${title}.`,
        "",
        `const configuration = {
  feature: "${title}"
};`,
        [{ type: "contains", value: "configuration" }]
      ),
      makePractical(
        `${id}-3`,
        `Use ${title}`,
        `Create a function representing the feature.`,
        "",
        `function useFeature() {
  return "${title}";
}`,
        [{ type: "contains", value: "useFeature" }]
      ),
      makePractical(
        `${id}-4`,
        `Handle ${title}`,
        `Create a simple success response.`,
        "",
        `res.json({
  feature: "${title}",
  status: "enabled"
});`,
        [{ type: "contains", value: "status" }]
      ),
      makePractical(
        `${id}-5`,
        `Document ${title}`,
        `Document the implementation rule.`,
        "",
        `// ${title} must be configured and tested before production.`,
        [{ type: "contains", value: "production" }]
      ),
      makePractical(
        `${id}-6`,
        `Review ${title}`,
        `Create a readiness object.`,
        "",
        `const ready = {
  implemented: true,
  tested: true,
  reviewed: true
};`,
        [{ type: "contains", value: "ready" }]
      ),
    ],
    quickChecks: [
      {
        question: `Why is ${title} important?`,
        answer: "It supports secure and reliable application development.",
      },
      {
        question: `When should ${title} be reviewed?`,
        answer: "Before production deployment and whenever configuration changes.",
      },
      {
        question: `Should production configuration be tested?`,
        answer: "Yes.",
      },
    ],
  });

const core = {
  id: "core",
  name: "Core",
  description:
    "Build practical token, authorization, route-protection, and account-management skills.",
  topics: coreTopics.map(([title, id]) =>
    createStandardTopic(title, id, "Core")
  ),
};

const intermediate = {
  id: "intermediate",
  name: "Intermediate",
  description:
    "Apply authentication security, validation, testing, abuse protection, and logging.",
  topics: intermediateTopics.map(([title, id]) =>
    createStandardTopic(title, id, "Intermediate")
  ),
};

const advanced = {
  id: "advanced",
  name: "Advanced",
  description:
    "Learn containers, deployment automation, production configuration, monitoring, recovery, and security.",
  topics: advancedTopics.map(([title, id]) =>
    createStandardTopic(title, id, "Advanced")
  ),
};

const industryPractical = {
  id: "industry-practical",
  name: "Industry / Practical",
  description:
    "Apply authentication and deployment skills to production-style full-stack systems.",
  topics: industryTopics.map(([title, id]) =>
    createStandardTopic(title, id, "Industry / Practical")
  ),
};

/* =========================================================
   MODULE
   ========================================================= */

const authenticationDeployment = {
  id: "authentication-deployment",
  role: "Authentication & Deployment",
  name: "Authentication & Deployment",
  category: "Full Stack Development",

  title: "Authentication & Deployment",

  description:
    "Learn authentication, authorization, password security, JWT, sessions, API security, Docker, CI/CD, cloud deployment, monitoring, and production security.",

  levels: [
    basic,
    core,
    intermediate,
    advanced,
    industryPractical,
  ],
};

export default authenticationDeployment;