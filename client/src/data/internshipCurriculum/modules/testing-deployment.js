const lessonSections = (topic, focus, examples, realWorld) => [
  {
    title: "Explanation",
    content:
      `${topic} is an important part of Testing & Deployment. ${focus} This topic helps developers verify software behavior, identify defects, prepare applications for release, and operate software reliably.`,
  },
  {
    title: "Why it is used",
    content:
      `Development teams use ${topic} to improve software quality, reduce production failures, and make releases safer and more predictable.`,
  },
  {
    title: "How it works",
    content:
      `A typical workflow involves defining expected behavior, implementing the appropriate test or deployment process, checking the result, identifying failures, correcting problems, and verifying the change again.`,
  },
  {
    title: "Syntax / structure",
    content:
      `The exact syntax depends on the programming language, testing framework, deployment platform, or automation tool. Focus on the structure of tests, configurations, environments, pipelines, and release processes.`,
  },
  {
    title: "Syntax explanation",
    content:
      `Break the implementation into smaller parts. Identify the setup, input, expected result, execution step, verification, cleanup, environment configuration, and failure-handling behavior.`,
  },
  {
    title: "Examples",
    content:
      `Practical examples include ${examples}. Start with a small test or deployment exercise, observe the result, introduce a controlled failure, and improve the workflow.`,
  },
  {
    title: "When / where to use",
    content:
      `Use ${topic} when developing, testing, releasing, monitoring, or maintaining software. It becomes especially important when applications move from local development into shared or production environments.`,
  },
  {
    title: "Common mistakes",
    content:
      `Common mistakes include testing only the happy path, ignoring edge cases, hardcoding environment values, exposing secrets, skipping deployment verification, having no rollback plan, and failing to monitor released software.`,
  },
  {
    title: "Real-world usage",
    content:
      `${realWorld} Professional teams combine these practices with version control, CI/CD, security, monitoring, logging, incident response, and release management.`,
  },
];

const createPracticals = (topicId, practicals) =>
  practicals.map((practical, index) => ({
    id: `${topicId}-p${index + 1}`,
    title: practical.title,
    instructions: practical.instructions,
    starterCode: practical.starterCode,
    solution: practical.solution,
    checks: practical.checks,
  }));

const createQuickChecks = (checks) =>
  checks.map((check) => ({
    question: check.question,
    answer: check.answer,
  }));

const testingDeployment = {
  id: "testing-deployment",
  name: "Testing & Deployment",
  icon: "🚀",
  description:
    "Learn software testing, test automation, debugging, CI/CD, Docker, deployment strategies, monitoring, reliability, and production release practices.",

  levels: [
    {
      id: "basic",
      name: "Basic",
      description:
        "Understand software testing fundamentals and how developers verify application behavior.",

      topics: [
        {
          id: "software-testing-fundamentals",
          title: "Software Testing Fundamentals",
          description:
            "Understand why software testing is needed, different testing levels, test cases, expected results, and the role of quality in development.",

          lesson: {
            sections: lessonSections(
              "Software Testing Fundamentals",
              "Software testing evaluates whether an application behaves as expected and helps identify defects before and after release.",
              "test cases, expected results, positive tests, negative tests, regression tests, unit tests, integration tests, and system tests",
              "Testing is used throughout software development to improve reliability and reduce the risk of defects reaching users."
            ),
          },

          practicals: createPracticals(
            "software-testing-fundamentals",
            [
              {
                title: "Write a Test Case",
                instructions:
                  "Create a test case for a login form with valid credentials.",
                starterCode:
                  `// Test case
// Requirement:
// Input:
// Expected result:
`,
                solution:
                  `// Test case
// Requirement: User should log in with valid credentials.
// Input: Valid email and password.
// Expected result: User is authenticated and redirected to the dashboard.
`,
                checks: [
                  { type: "contains", value: "Expected result" },
                  { type: "contains", value: "authenticated" },
                ],
              },
              {
                title: "Create a Negative Test",
                instructions:
                  "Create a negative test for an invalid password.",
                starterCode:
                  `// Negative test
`,
                solution:
                  `// Negative test:
// Input: Valid email and incorrect password.
// Expected result: Login fails and a safe error message is displayed.
`,
                checks: [
                  { type: "contains", value: "incorrect password" },
                  { type: "contains", value: "fails" },
                ],
              },
              {
                title: "Test a Function",
                instructions:
                  "Write simple assertions for a function that adds two numbers.",
                starterCode:
                  `function add(a, b) {
  return a + b;
}

// Add tests here.
`,
                solution:
                  `function add(a, b) {
  return a + b;
}

console.assert(add(2, 3) === 5);
console.assert(add(0, 0) === 0);
`,
                checks: [
                  { type: "contains", value: "console.assert" },
                ],
              },
              {
                title: "Identify Test Types",
                instructions:
                  "Match common testing types with their purpose.",
                starterCode:
                  `// Test types
`,
                solution:
                  `// Unit test -> Tests a small unit of code.
// Integration test -> Tests interaction between components.
// System test -> Tests the complete application.
// Regression test -> Checks that existing behavior still works.
`,
                checks: [
                  { type: "contains", value: "Unit test" },
                  { type: "contains", value: "Integration test" },
                ],
              },
              {
                title: "Create an Edge Case List",
                instructions:
                  "List edge cases for a function that calculates an average.",
                starterCode:
                  `// Edge cases
`,
                solution:
                  `// Edge cases:
// Empty input
// One value
// Negative values
// Very large values
// Invalid input
`,
                checks: [
                  { type: "contains", value: "Empty input" },
                  { type: "contains", value: "Invalid input" },
                ],
              },
              {
                title: "Testing Checklist",
                instructions:
                  "Create a basic checklist before declaring a feature tested.",
                starterCode:
                  `// Testing checklist
`,
                solution:
                  `// Testing checklist:
// Happy path tested
// Invalid input tested
// Edge cases tested
// Error handling tested
// Integration behavior tested
// Regression checks completed
`,
                checks: [
                  { type: "contains", value: "Edge cases" },
                  { type: "contains", value: "Regression" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "Why is software testing important?",
              answer:
                "It helps detect defects and verify that software behaves as expected.",
            },
            {
              question: "What is a test case?",
              answer:
                "A defined scenario with inputs, conditions, and expected results.",
            },
            {
              question: "What is a positive test?",
              answer:
                "A test using valid expected input to verify normal behavior.",
            },
            {
              question: "What is a negative test?",
              answer:
                "A test that verifies how software handles invalid or unexpected input.",
            },
            {
              question: "What is regression testing?",
              answer:
                "Testing existing behavior after changes to ensure it still works.",
            },
            {
              question: "Why test edge cases?",
              answer:
                "They reveal failures that may not appear during normal usage.",
            },
          ]),
        },

        {
          id: "unit-integration-system-testing",
          title: "Unit, Integration & System Testing",
          description:
            "Understand the differences between unit, integration, and system testing and learn where each type fits in a software project.",

          lesson: {
            sections: lessonSections(
              "Unit, Integration & System Testing",
              "Different testing levels verify different parts of an application, from individual functions to complete user workflows.",
              "testing functions independently, testing database interactions, testing API integrations, and testing complete application workflows",
              "Development teams combine these testing levels to detect defects at different stages and gain confidence before releasing software."
            ),
          },

          practicals: createPracticals(
            "unit-integration-system-testing",
            [
              {
                title: "Create a Unit Test",
                instructions:
                  "Write a simple unit test for a discount calculation function.",
                starterCode:
                  `function discount(price, rate) {
  return price - price * rate;
}

// Add test.
`,
                solution:
                  `function discount(price, rate) {
  return price - price * rate;
}

console.assert(discount(100, 0.1) === 90);
`,
                checks: [
                  { type: "contains", value: "console.assert" },
                ],
              },
              {
                title: "Identify an Integration Test",
                instructions:
                  "Describe an integration test for a login API connected to a database.",
                starterCode:
                  `// Integration test
`,
                solution:
                  `// Integration test:
// Send login request.
// API validates credentials.
// API queries the database.
// Database returns the user.
// API returns authentication result.
`,
                checks: [
                  { type: "contains", value: "database" },
                  { type: "contains", value: "API" },
                ],
              },
              {
                title: "Create a System Test",
                instructions:
                  "Describe a complete system test for an online shopping checkout.",
                starterCode:
                  `// System test
`,
                solution:
                  `// System test:
// Login
// Select product
// Add to cart
// Enter address
// Complete payment
// Verify order confirmation
`,
                checks: [
                  { type: "contains", value: "payment" },
                  { type: "contains", value: "confirmation" },
                ],
              },
              {
                title: "Choose the Test Level",
                instructions:
                  "Identify whether a scenario is unit, integration, or system testing.",
                starterCode:
                  `// Scenarios
`,
                solution:
                  `// Calculate total function -> Unit
// API + database interaction -> Integration
// Complete checkout flow -> System
`,
                checks: [
                  { type: "contains", value: "Unit" },
                  { type: "contains", value: "Integration" },
                  { type: "contains", value: "System" },
                ],
              },
              {
                title: "Test Boundary Conditions",
                instructions:
                  "Create test cases for a function accepting values from 1 to 100.",
                starterCode:
                  `// Boundary tests
`,
                solution:
                  `// Boundary tests:
// 1 -> valid
// 100 -> valid
// 0 -> invalid
// 101 -> invalid
`,
                checks: [
                  { type: "contains", value: "100" },
                  { type: "contains", value: "101" },
                ],
              },
              {
                title: "Testing Strategy",
                instructions:
                  "Create a simple testing strategy for a small web application.",
                starterCode:
                  `// Testing strategy
`,
                solution:
                  `// Testing strategy:
// Unit test core functions.
// Integration test APIs and database operations.
// System test critical user workflows.
// Run regression tests before release.
`,
                checks: [
                  { type: "contains", value: "Unit" },
                  { type: "contains", value: "Regression" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What is unit testing?",
              answer:
                "Testing a small isolated unit such as a function or class.",
            },
            {
              question: "What is integration testing?",
              answer:
                "Testing interactions between components or systems.",
            },
            {
              question: "What is system testing?",
              answer:
                "Testing the complete application or a complete system workflow.",
            },
            {
              question: "Why use multiple testing levels?",
              answer:
                "Different levels detect different categories of defects.",
            },
            {
              question: "What is a boundary test?",
              answer:
                "A test focused on values near the limits of valid input.",
            },
            {
              question: "Should system testing replace unit testing?",
              answer:
                "No. They serve different purposes and provide different feedback.",
            },
          ]),
        },
      ],
    },

    {
      id: "core",
      name: "Core",
      description:
        "Develop practical debugging, test automation, API testing, and quality-assurance workflows.",

      topics: [
        {
          id: "debugging-error-analysis",
          title: "Debugging & Error Analysis",
          description:
            "Learn systematic debugging, error analysis, logging, reproduction, root-cause investigation, and safe fixes.",

          lesson: {
            sections: lessonSections(
              "Debugging & Error Analysis",
              "Debugging is the systematic process of identifying, reproducing, understanding, and fixing defects in software.",
              "reading stack traces, inspecting variables, reproducing bugs, using logs, isolating failures, checking recent changes, and verifying fixes",
              "Developers use debugging every day when investigating failed tests, incorrect behavior, API errors, performance problems, and production incidents."
            ),
          },

          practicals: createPracticals(
            "debugging-error-analysis",
            [
              {
                title: "Find a Logic Error",
                instructions:
                  "Identify and correct the logic error in the function.",
                starterCode:
                  `function isAdult(age) {
  return age < 18;
}
`,
                solution:
                  `function isAdult(age) {
  return age >= 18;
}
`,
                checks: [
                  { type: "contains", value: ">= 18" },
                ],
              },
              {
                title: "Use Error Handling",
                instructions:
                  "Add safe error handling to a JSON parsing operation.",
                starterCode:
                  `function parseData(value) {
  return JSON.parse(value);
}
`,
                solution:
                  `function parseData(value) {
  try {
    return JSON.parse(value);
  } catch (error) {
    console.error("Invalid JSON:", error.message);
    return null;
  }
}
`,
                checks: [
                  { type: "contains", value: "try" },
                  { type: "contains", value: "catch" },
                ],
              },
              {
                title: "Create a Debugging Checklist",
                instructions:
                  "Create a systematic checklist for investigating a bug.",
                starterCode:
                  `// Debugging checklist
`,
                solution:
                  `// Debugging checklist:
// Reproduce the problem
// Read the error
// Check recent changes
// Inspect inputs and state
// Isolate the failing component
// Identify root cause
// Apply a minimal fix
// Retest
`,
                checks: [
                  { type: "contains", value: "Reproduce" },
                  { type: "contains", value: "root cause" },
                ],
              },
              {
                title: "Add Diagnostic Logging",
                instructions:
                  "Add useful logging to a function that processes an order.",
                starterCode:
                  `function processOrder(order) {
  // Add logging.
}
`,
                solution:
                  `function processOrder(order) {
  console.log("Processing order:", order.id);

  if (!order.items?.length) {
    console.warn("Order has no items:", order.id);
    return false;
  }

  return true;
}
`,
                checks: [
                  { type: "contains", value: "console.log" },
                  { type: "contains", value: "console.warn" },
                ],
              },
              {
                title: "Analyze a Stack Trace",
                instructions:
                  "Write the steps you would take after receiving a stack-trace error.",
                starterCode:
                  `// Stack trace analysis
`,
                solution:
                  `// Stack trace analysis:
// Identify the error type.
// Find the relevant file and line.
// Inspect the calling function.
// Check input values.
// Reproduce the problem.
// Fix the root cause.
// Run tests.
`,
                checks: [
                  { type: "contains", value: "error type" },
                  { type: "contains", value: "root cause" },
                ],
              },
              {
                title: "Verify a Bug Fix",
                instructions:
                  "Create a verification plan after fixing a reported defect.",
                starterCode:
                  `// Bug fix verification
`,
                solution:
                  `// Bug fix verification:
// Reproduce the original bug.
// Confirm the fix resolves it.
// Test related functionality.
// Test edge cases.
// Run regression tests.
// Document the result.
`,
                checks: [
                  { type: "contains", value: "regression" },
                  { type: "contains", value: "edge cases" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What is debugging?",
              answer:
                "The systematic process of finding and fixing software defects.",
            },
            {
              question: "What is a stack trace?",
              answer:
                "Information showing the sequence of calls leading to an error.",
            },
            {
              question: "Why reproduce a bug?",
              answer:
                "Reproduction provides a reliable way to observe and investigate the failure.",
            },
            {
              question: "What is root cause?",
              answer:
                "The underlying reason a problem occurred.",
            },
            {
              question: "Why use logs?",
              answer:
                "Logs provide useful evidence about application behavior and failures.",
            },
            {
              question: "What should happen after a fix?",
              answer:
                "Retest the fix and verify related behavior to avoid regressions.",
            },
          ]),
        },

        {
          id: "test-automation-api-testing",
          title: "Test Automation & API Testing",
          description:
            "Learn automated testing concepts and how to validate REST APIs, responses, errors, authentication, and edge cases.",

          lesson: {
            sections: lessonSections(
              "Test Automation & API Testing",
              "Automated tests execute repeatable checks consistently and are especially useful for APIs, business logic, regression testing, and continuous integration.",
              "API requests, status-code assertions, response validation, authentication tests, invalid inputs, automated regression suites, and test data",
              "Development teams run automated tests locally and in CI pipelines to detect defects before changes are released."
            ),
          },

          practicals: createPracticals(
            "test-automation-api-testing",
            [
              {
                title: "Define API Test Cases",
                instructions:
                  "Create test cases for a GET /users API endpoint.",
                starterCode:
                  `// API test cases
`,
                solution:
                  `// API test cases:
// Returns 200 for valid request.
// Returns expected user structure.
// Handles empty result.
// Handles server failure.
// Requires authentication when applicable.
`,
                checks: [
                  { type: "contains", value: "200" },
                  { type: "contains", value: "authentication" },
                ],
              },
              {
                title: "Assert a Response",
                instructions:
                  "Write a simple assertion for an API response object.",
                starterCode:
                  `const response = {
  status: 200,
  body: {
    success: true,
  },
};

// Add assertions.
`,
                solution:
                  `const response = {
  status: 200,
  body: {
    success: true,
  },
};

console.assert(response.status === 200);
console.assert(response.body.success === true);
`,
                checks: [
                  { type: "contains", value: "console.assert" },
                ],
              },
              {
                title: "Test Invalid Input",
                instructions:
                  "Create an API test case for a missing required email field.",
                starterCode:
                  `// Invalid API request
`,
                solution:
                  `// Invalid API request:
// POST /api/users
// Body: { name: "Rahul" }
// Expected status: 400
// Expected result: Validation error for missing email.
`,
                checks: [
                  { type: "contains", value: "400" },
                  { type: "contains", value: "missing email" },
                ],
              },
              {
                title: "Test Authentication",
                instructions:
                  "Create API test cases for authenticated and unauthenticated requests.",
                starterCode:
                  `// Authentication tests
`,
                solution:
                  `// Authentication tests:
// Valid token -> request succeeds.
// Missing token -> request rejected.
// Invalid token -> request rejected.
// Expired token -> request rejected.
`,
                checks: [
                  { type: "contains", value: "Valid token" },
                  { type: "contains", value: "Invalid token" },
                ],
              },
              {
                title: "Build a Regression Checklist",
                instructions:
                  "Create a regression checklist for an API after a backend change.",
                starterCode:
                  `// Regression checklist
`,
                solution:
                  `// Regression checklist:
// Authentication
// CRUD operations
// Validation
// Error handling
// Existing response structure
// Database operations
// Important integrations
`,
                checks: [
                  { type: "contains", value: "Authentication" },
                  { type: "contains", value: "Database" },
                ],
              },
              {
                title: "Design an Automated Test Suite",
                instructions:
                  "Design a basic automated test structure for a REST API.",
                starterCode:
                  `// Automated test suite
`,
                solution:
                  `// Automated test suite:
// Authentication tests
// User API tests
// Validation tests
// Error tests
// Authorization tests
// Database integration tests
// Regression tests
`,
                checks: [
                  { type: "contains", value: "Authorization" },
                  { type: "contains", value: "Regression" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What is test automation?",
              answer:
                "Using software to execute repeatable tests automatically.",
            },
            {
              question: "Why automate API tests?",
              answer:
                "APIs have repeatable inputs and outputs that can be checked consistently.",
            },
            {
              question: "What should API tests verify?",
              answer:
                "Status codes, response data, validation, errors, authorization, and expected behavior.",
            },
            {
              question: "What is a regression suite?",
              answer:
                "A collection of tests that checks existing behavior after changes.",
            },
            {
              question: "Why test invalid requests?",
              answer:
                "To verify that the API handles bad input safely and predictably.",
            },
            {
              question: "Where can automated tests run?",
              answer:
                "Locally, in development environments, and automatically inside CI pipelines.",
            },
          ]),
        },
      ],
    },

    {
      id: "intermediate",
      name: "Intermediate",
      description:
        "Learn CI/CD, Docker, environment management, and automated software delivery practices.",

      topics: [
        {
          id: "ci-cd-fundamentals",
          title: "CI/CD Fundamentals",
          description:
            "Understand continuous integration, continuous delivery, automated builds, testing pipelines, and software release automation.",

          lesson: {
            sections: lessonSections(
              "CI/CD Fundamentals",
              "CI/CD automates parts of the software delivery process so changes can be built, tested, validated, and released consistently.",
              "source-control triggers, automated builds, automated tests, artifact creation, deployment stages, environment promotion, and pipeline failures",
              "Teams use CI/CD pipelines to reduce manual release work and detect integration problems earlier."
            ),
          },

          practicals: createPracticals(
            "ci-cd-fundamentals",
            [
              {
                title: "Design a CI Pipeline",
                instructions:
                  "Create a basic CI pipeline flow for a Node.js application.",
                starterCode:
                  `// CI pipeline
`,
                solution:
                  `// CI pipeline:
// Checkout source
// Install dependencies
// Run linting
// Run tests
// Build application
// Report result
`,
                checks: [
                  { type: "contains", value: "Run tests" },
                  { type: "contains", value: "Build application" },
                ],
              },
              {
                title: "Create a Release Pipeline",
                instructions:
                  "Create a simple flow from code commit to production deployment.",
                starterCode:
                  `// Release pipeline
`,
                solution:
                  `// Release pipeline:
// Commit
// Build
// Test
// Security checks
// Deploy staging
// Verify
// Deploy production
// Monitor
`,
                checks: [
                  { type: "contains", value: "staging" },
                  { type: "contains", value: "production" },
                ],
              },
              {
                title: "Define Pipeline Failure Rules",
                instructions:
                  "List conditions that should stop a deployment pipeline.",
                starterCode:
                  `// Pipeline failure rules
`,
                solution:
                  `// Pipeline failure rules:
// Build failure
// Test failure
// Security check failure
// Deployment verification failure
`,
                checks: [
                  { type: "contains", value: "Test failure" },
                  { type: "contains", value: "Security" },
                ],
              },
              {
                title: "Environment Promotion",
                instructions:
                  "Describe how an application can move through development, staging, and production.",
                starterCode:
                  `// Environment promotion
`,
                solution:
                  `// Environment promotion:
// Development -> Developer validation
// Staging -> Integration and release verification
// Production -> Live users
`,
                checks: [
                  { type: "contains", value: "Staging" },
                  { type: "contains", value: "Production" },
                ],
              },
              {
                title: "Deployment Approval Checklist",
                instructions:
                  "Create a checklist for approving a production deployment.",
                starterCode:
                  `// Deployment approval
`,
                solution:
                  `// Deployment approval:
// Tests passed
// Build successful
// Security checks passed
// Configuration verified
// Rollback plan ready
// Monitoring ready
`,
                checks: [
                  { type: "contains", value: "Rollback" },
                  { type: "contains", value: "Monitoring" },
                ],
              },
              {
                title: "CI/CD Project Plan",
                instructions:
                  "Create a CI/CD implementation plan for a web application.",
                starterCode:
                  `// CI/CD project plan
`,
                solution:
                  `// CI/CD project plan:
// Connect repository
// Configure build
// Configure automated tests
// Create deployment environments
// Add deployment automation
// Add monitoring
// Document rollback process
`,
                checks: [
                  { type: "contains", value: "automated tests" },
                  { type: "contains", value: "rollback" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What is CI?",
              answer:
                "Continuous Integration: frequently integrating changes with automated validation.",
            },
            {
              question: "What is CD?",
              answer:
                "Continuous Delivery or Deployment: automating software release processes.",
            },
            {
              question: "Why automate tests in CI?",
              answer:
                "To detect defects before changes progress toward release.",
            },
            {
              question: "Why use staging?",
              answer:
                "It provides an environment to verify changes before production.",
            },
            {
              question: "What should stop a pipeline?",
              answer:
                "Important failures such as build, test, security, or deployment verification failures.",
            },
            {
              question: "Why have deployment automation?",
              answer:
                "It makes releases more consistent, repeatable, and less error-prone.",
            },
          ]),
        },

        {
          id: "docker-containerization",
          title: "Docker & Containerization",
          description:
            "Understand containers, Docker images, Dockerfiles, ports, environment variables, and containerized application deployment.",

          lesson: {
            sections: lessonSections(
              "Docker & Containerization",
              "Containers package applications and their required runtime components into reproducible environments.",
              "Dockerfiles, images, containers, ports, environment variables, volumes, container registries, and application services",
              "Containers are commonly used in development, CI/CD, testing, cloud deployments, microservices, and production infrastructure."
            ),
          },

          practicals: createPracticals(
            "docker-containerization",
            [
              {
                title: "Create a Dockerfile",
                instructions:
                  "Create a basic Dockerfile for a Node.js application.",
                starterCode:
                  `# Dockerfile
`,
                solution:
                  `FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
`,
                checks: [
                  { type: "contains", value: "FROM node:20" },
                  { type: "contains", value: "EXPOSE 5000" },
                ],
              },
              {
                title: "Build an Image",
                instructions:
                  "Write the Docker command for building an image named devfolio-api.",
                starterCode:
                  `# Docker command
`,
                solution:
                  `docker build -t devfolio-api .
`,
                checks: [
                  { type: "contains", value: "docker build" },
                ],
              },
              {
                title: "Run a Container",
                instructions:
                  "Write a command that maps local port 5000 to container port 5000.",
                starterCode:
                  `# Docker command
`,
                solution:
                  `docker run -p 5000:5000 devfolio-api
`,
                checks: [
                  { type: "contains", value: "-p 5000:5000" },
                ],
              },
              {
                title: "Use Environment Variables",
                instructions:
                  "Describe how environment variables should be used for application configuration.",
                starterCode:
                  `// Environment configuration
`,
                solution:
                  `// Environment configuration:
// PORT -> application port
// DATABASE_URL -> database connection
// JWT_SECRET -> authentication secret
// Never hardcode sensitive secrets into source code.
`,
                checks: [
                  { type: "contains", value: "DATABASE_URL" },
                  { type: "contains", value: "JWT_SECRET" },
                ],
              },
              {
                title: "Containerize an API",
                instructions:
                  "Create a checklist for containerizing an Express API.",
                starterCode:
                  `// Containerization checklist
`,
                solution:
                  `// Containerization checklist:
// Create Dockerfile
// Install dependencies
// Copy source
// Configure environment
// Expose application port
// Define startup command
// Build image
// Run and test container
`,
                checks: [
                  { type: "contains", value: "Dockerfile" },
                  { type: "contains", value: "test container" },
                ],
              },
              {
                title: "Docker Production Checklist",
                instructions:
                  "Create a checklist for running a containerized application safely.",
                starterCode:
                  `// Production Docker checklist
`,
                solution:
                  `// Production Docker checklist:
// Use an appropriate base image
// Avoid unnecessary packages
// Do not include secrets
// Configure environment variables
// Expose only required ports
// Log application events
// Monitor the container
`,
                checks: [
                  { type: "contains", value: "secrets" },
                  { type: "contains", value: "Monitor" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What is a container?",
              answer:
                "An isolated environment containing an application and its runtime dependencies.",
            },
            {
              question: "What is a Docker image?",
              answer:
                "A packaged template used to create containers.",
            },
            {
              question: "What is a Dockerfile?",
              answer:
                "A file describing how to build a Docker image.",
            },
            {
              question: "Why use containers?",
              answer:
                "They provide more consistent and reproducible application environments.",
            },
            {
              question: "Should secrets be stored in a Dockerfile?",
              answer:
                "No. Secrets should be supplied through secure configuration mechanisms.",
            },
            {
              question: "What does port mapping do?",
              answer:
                "It connects a host port to a port exposed by a container.",
            },
          ]),
        },
      ],
    },

    {
      id: "advanced",
      name: "Advanced",
      description:
        "Handle production deployment strategies, monitoring, reliability, rollback, and operational concerns.",

      topics: [
        {
          id: "deployment-strategies",
          title: "Deployment Strategies & Release Management",
          description:
            "Learn deployment approaches such as rolling, blue-green, canary, staged releases, rollback, and release planning.",

          lesson: {
            sections: lessonSections(
              "Deployment Strategies & Release Management",
              "Deployment strategies control how new software versions are introduced to users and how teams recover when releases fail.",
              "rolling deployments, blue-green deployments, canary releases, feature flags, staged rollouts, health checks, and rollback plans",
              "Production teams choose release strategies based on application risk, traffic, availability requirements, infrastructure, and operational maturity."
            ),
          },

          practicals: createPracticals(
            "deployment-strategies",
            [
              {
                title: "Choose a Deployment Strategy",
                instructions:
                  "Choose an appropriate strategy for a high-risk application update and explain why.",
                starterCode:
                  `// Deployment strategy
`,
                solution:
                  `// Strategy: Canary deployment
// Reason: Release to a small percentage of users first,
// monitor behavior, then gradually increase traffic.
`,
                checks: [
                  { type: "contains", value: "Canary" },
                  { type: "contains", value: "monitor" },
                ],
              },
              {
                title: "Create a Rollback Plan",
                instructions:
                  "Create a basic rollback plan for a failed deployment.",
                starterCode:
                  `// Rollback plan
`,
                solution:
                  `// Rollback plan:
// Detect failure
// Stop further rollout
// Restore previous stable version
// Verify application health
// Monitor recovery
// Investigate root cause
`,
                checks: [
                  { type: "contains", value: "previous stable version" },
                  { type: "contains", value: "Verify" },
                ],
              },
              {
                title: "Blue-Green Deployment",
                instructions:
                  "Describe the basic flow of a blue-green deployment.",
                starterCode:
                  `// Blue-green deployment
`,
                solution:
                  `// Blue-green deployment:
// Blue = current production version
// Green = new version
// Deploy and verify Green
// Switch traffic to Green
// Keep Blue available for rollback
`,
                checks: [
                  { type: "contains", value: "Green" },
                  { type: "contains", value: "rollback" },
                ],
              },
              {
                title: "Canary Rollout Plan",
                instructions:
                  "Create a staged rollout plan using increasing traffic percentages.",
                starterCode:
                  `// Canary rollout
`,
                solution:
                  `// Canary rollout:
// 5% traffic
// Monitor
// 25% traffic
// Monitor
// 50% traffic
// Monitor
// 100% traffic
`,
                checks: [
                  { type: "contains", value: "5%" },
                  { type: "contains", value: "100%" },
                ],
              },
              {
                title: "Release Readiness Review",
                instructions:
                  "Create a release-readiness checklist.",
                starterCode:
                  `// Release readiness
`,
                solution:
                  `// Release readiness:
// Tests passed
// Security reviewed
// Configuration verified
// Database changes reviewed
// Monitoring configured
// Rollback plan ready
// Stakeholders informed
`,
                checks: [
                  { type: "contains", value: "Security" },
                  { type: "contains", value: "Rollback" },
                ],
              },
              {
                title: "Release Incident Plan",
                instructions:
                  "Create a plan for handling a deployment that causes errors immediately after release.",
                starterCode:
                  `// Release incident
`,
                solution:
                  `// Release incident:
// Confirm issue
// Check monitoring and logs
// Stop rollout
// Roll back if required
// Verify recovery
// Communicate status
// Perform root-cause analysis
`,
                checks: [
                  { type: "contains", value: "roll back" },
                  { type: "contains", value: "root-cause" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What is a rolling deployment?",
              answer:
                "Replacing or updating application instances gradually rather than all at once.",
            },
            {
              question: "What is blue-green deployment?",
              answer:
                "Maintaining two environments and switching traffic between them.",
            },
            {
              question: "What is a canary release?",
              answer:
                "Releasing a new version to a small portion of traffic before wider rollout.",
            },
            {
              question: "Why have rollback?",
              answer:
                "To restore a stable version when a release causes serious problems.",
            },
            {
              question: "What is a feature flag?",
              answer:
                "A mechanism that controls whether functionality is enabled for users.",
            },
            {
              question: "Why monitor during deployment?",
              answer:
                "To detect failures and unexpected behavior before the rollout expands.",
            },
          ]),
        },

        {
          id: "monitoring-reliability-production",
          title: "Monitoring, Reliability & Production Operations",
          description:
            "Learn application monitoring, health checks, logs, metrics, alerts, reliability, incident response, and production operations.",

          lesson: {
            sections: lessonSections(
              "Monitoring, Reliability & Production Operations",
              "Production monitoring provides visibility into application health, performance, errors, availability, and resource usage.",
              "health checks, logs, metrics, alerts, response times, error rates, uptime, incident response, and recovery procedures",
              "Production teams use monitoring and operational practices to detect issues, respond to incidents, and maintain reliable services."
            ),
          },

          practicals: createPracticals(
            "monitoring-reliability-production",
            [
              {
                title: "Create a Health Check",
                instructions:
                  "Create a simple Express-style health-check response.",
                starterCode:
                  `app.get("/health", (req, res) => {
  // Implement.
});
`,
                solution:
                  `app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "api",
  });
});
`,
                checks: [
                  { type: "contains", value: "/health" },
                  { type: "contains", value: "status: 200" },
                ],
              },
              {
                title: "Define Monitoring Metrics",
                instructions:
                  "List important metrics for a production API.",
                starterCode:
                  `// API metrics
`,
                solution:
                  `// API metrics:
// Request count
// Error rate
// Response time
// CPU usage
// Memory usage
// Database latency
`,
                checks: [
                  { type: "contains", value: "Error rate" },
                  { type: "contains", value: "Response time" },
                ],
              },
              {
                title: "Create Alert Rules",
                instructions:
                  "Create example alert conditions for an API.",
                starterCode:
                  `// Alert rules
`,
                solution:
                  `// Alert rules:
// High error rate
// High response latency
// Service unavailable
// Database connection failures
// High memory usage
`,
                checks: [
                  { type: "contains", value: "error rate" },
                  { type: "contains", value: "memory" },
                ],
              },
              {
                title: "Incident Response Plan",
                instructions:
                  "Create a basic production incident response workflow.",
                starterCode:
                  `// Incident response
`,
                solution:
                  `// Incident response:
// Detect
// Assess impact
// Communicate
// Mitigate
// Recover
// Investigate
// Document
// Improve
`,
                checks: [
                  { type: "contains", value: "Mitigate" },
                  { type: "contains", value: "Document" },
                ],
              },
              {
                title: "Reliability Checklist",
                instructions:
                  "Create a checklist for improving application reliability.",
                starterCode:
                  `// Reliability checklist
`,
                solution:
                  `// Reliability checklist:
// Health checks
// Monitoring
// Automated tests
// Backups
// Error handling
// Recovery procedures
// Capacity planning
`,
                checks: [
                  { type: "contains", value: "Backups" },
                  { type: "contains", value: "Recovery" },
                ],
              },
              {
                title: "Production Operations Plan",
                instructions:
                  "Create a basic operational plan for a production API.",
                starterCode:
                  `// Production operations
`,
                solution:
                  `// Production operations:
// Monitor health and performance
// Review logs
// Respond to alerts
// Manage deployments
// Maintain backups
// Handle incidents
// Review reliability improvements
`,
                checks: [
                  { type: "contains", value: "Monitor" },
                  { type: "contains", value: "incidents" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What is monitoring?",
              answer:
                "Collecting and observing information about system health and behavior.",
            },
            {
              question: "What is a health check?",
              answer:
                "A mechanism used to determine whether a service is functioning or reachable.",
            },
            {
              question: "What is an alert?",
              answer:
                "A notification triggered when a defined condition requires attention.",
            },
            {
              question: "Why monitor error rate?",
              answer:
                "A rising error rate can indicate application or infrastructure problems.",
            },
            {
              question: "What is incident response?",
              answer:
                "The process of detecting, managing, recovering from, and learning from production incidents.",
            },
            {
              question: "Why maintain backups?",
              answer:
                "Backups help recover important data after failures or data-loss events.",
            },
          ]),
        },
      ],
    },

    {
      id: "industry-practical",
      name: "Industry / Practical",
      description:
        "Combine testing, CI/CD, containers, deployment, monitoring, and reliability into a realistic production project.",

      topics: [
        {
          id: "production-testing-deployment-project",
          title: "Production Testing & Deployment Project",
          description:
            "Build a complete testing and deployment workflow covering automated testing, CI/CD, Docker, production deployment, monitoring, and rollback.",

          lesson: {
            sections: lessonSections(
              "Production Testing & Deployment Project",
              "A production delivery workflow connects development, testing, packaging, deployment, monitoring, and incident response into one repeatable process.",
              "writing tests, running CI checks, building Docker images, deploying to staging, verifying production health, monitoring metrics, and rolling back failed releases",
              "Professional software teams use integrated testing and deployment workflows to release changes safely and repeatedly."
            ),
          },

          practicals: createPracticals(
            "production-testing-deployment-project",
            [
              {
                title: "Create a Complete Test Plan",
                instructions:
                  "Create a test plan for a production-ready REST API.",
                starterCode:
                  `// Complete test plan
`,
                solution:
                  `// Complete test plan:
// Unit tests
// Integration tests
// API tests
// Authentication tests
// Authorization tests
// Validation tests
// Error tests
// Regression tests
`,
                checks: [
                  { type: "contains", value: "Integration tests" },
                  { type: "contains", value: "Regression tests" },
                ],
              },
              {
                title: "Create a CI/CD Workflow",
                instructions:
                  "Design the complete pipeline from code commit to production.",
                starterCode:
                  `// CI/CD workflow
`,
                solution:
                  `// CI/CD workflow:
// Commit
// Install dependencies
// Lint
// Unit tests
// Integration tests
// Build
// Create artifact/image
// Deploy staging
// Verify
// Deploy production
// Monitor
`,
                checks: [
                  { type: "contains", value: "Unit tests" },
                  { type: "contains", value: "Deploy production" },
                ],
              },
              {
                title: "Production Docker Plan",
                instructions:
                  "Create a production containerization checklist.",
                starterCode:
                  `// Docker production plan
`,
                solution:
                  `// Docker production plan:
// Use appropriate base image
// Install only required dependencies
// Configure environment variables
// Do not include secrets
// Expose required port
// Define health check
// Build and scan image
// Run container
`,
                checks: [
                  { type: "contains", value: "health check" },
                  { type: "contains", value: "secrets" },
                ],
              },
              {
                title: "Deployment Verification",
                instructions:
                  "Create a checklist for verifying an application after deployment.",
                starterCode:
                  `// Deployment verification
`,
                solution:
                  `// Deployment verification:
// Service is reachable
// Health check passes
// Authentication works
// Main API endpoints work
// Database connection works
// Error rate is normal
// Logs contain no unexpected failures
`,
                checks: [
                  { type: "contains", value: "Health check" },
                  { type: "contains", value: "Database" },
                ],
              },
              {
                title: "Production Rollback Exercise",
                instructions:
                  "Create a rollback workflow for a release that increases API errors.",
                starterCode:
                  `// Rollback exercise
`,
                solution:
                  `// Rollback exercise:
// Detect increased errors
// Stop rollout
// Identify release version
// Restore previous stable version
// Verify health
// Monitor recovery
// Investigate root cause
`,
                checks: [
                  { type: "contains", value: "previous stable version" },
                  { type: "contains", value: "Monitor" },
                ],
              },
              {
                title: "Final Production Delivery Project",
                instructions:
                  "Design the complete lifecycle for deploying a backend application from development to production.",
                starterCode:
                  `// Final project
`,
                solution:
                  `// Final production delivery project:
// 1. Develop feature
// 2. Commit to Git
// 3. Run automated tests
// 4. Build application
// 5. Build Docker image
// 6. Deploy staging
// 7. Run verification tests
// 8. Deploy production
// 9. Monitor health and metrics
// 10. Maintain rollback capability
`,
                checks: [
                  { type: "contains", value: "automated tests" },
                  { type: "contains", value: "Docker" },
                  { type: "contains", value: "Monitor" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What should happen before production deployment?",
              answer:
                "Required tests, reviews, security checks, configuration validation, and release planning.",
            },
            {
              question: "Why use CI/CD?",
              answer:
                "To make software validation and delivery more automated, consistent, and repeatable.",
            },
            {
              question: "Why use Docker in delivery?",
              answer:
                "It helps package applications into reproducible runtime environments.",
            },
            {
              question: "What should be checked after deployment?",
              answer:
                "Availability, health checks, key workflows, errors, logs, and important metrics.",
            },
            {
              question: "Why maintain rollback capability?",
              answer:
                "It provides a recovery path when a release causes serious problems.",
            },
            {
              question: "What completes the production lifecycle?",
              answer:
                "Monitoring, maintenance, incident response, improvements, and future releases.",
            },
          ]),
        },
      ],
    },
  ],
};

export default testingDeployment;