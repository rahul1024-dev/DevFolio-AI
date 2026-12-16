const lessonSections = (topic, focus, examples, realWorld) => [
  {
    title: "Explanation",
    content:
      `${topic} is an important part of Software Development. ${focus} This topic helps developers understand how professional software is planned, designed, implemented, reviewed, tested, and maintained.`,
  },
  {
    title: "Why it is used",
    content:
      `Software teams use ${topic} to build reliable, maintainable, understandable, and scalable applications. It helps developers reduce defects, collaborate effectively, and make better technical decisions.`,
  },
  {
    title: "How it works",
    content:
      `A professional workflow usually starts by understanding the requirement, planning the implementation, writing and reviewing code, testing the result, fixing problems, and continuously improving the software.`,
  },
  {
    title: "Syntax / structure",
    content:
      `The exact syntax depends on the programming language and development tools being used. Focus on the structure of the implementation, responsibilities of each component, inputs and outputs, and how different parts of the software interact.`,
  },
  {
    title: "Syntax explanation",
    content:
      `Break the implementation into smaller components. Identify the purpose of each component, its inputs and outputs, dependencies, responsibilities, and how it communicates with other parts of the application.`,
  },
  {
    title: "Examples",
    content:
      `Practical examples include ${examples}. Start with a small implementation, verify the behavior, identify problems, and improve the solution using appropriate development practices.`,
  },
  {
    title: "When / where to use",
    content:
      `Use ${topic} when developing, reviewing, maintaining, or improving software. The techniques become especially important when working on team projects, production applications, APIs, services, and long-term codebases.`,
  },
  {
    title: "Common mistakes",
    content:
      `Common mistakes include unclear requirements, poor organization, tightly coupled code, skipping reviews, insufficient testing, unnecessary complexity, weak documentation, and making changes without considering their impact on the rest of the system.`,
  },
  {
    title: "Real-world usage",
    content:
      `${realWorld} Professional software teams combine these practices with version control, testing, CI/CD, monitoring, security, documentation, and code reviews to maintain reliable software throughout its lifecycle.`,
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

const softwareDevelopment = {
  id: "software-development",
  name: "Software Development",
  icon: "🛠️",
  description:
    "Learn professional software development practices including SDLC, Git, requirements, architecture, OOP, code quality, design patterns, collaboration, and production software maintenance.",

  levels: [
    {
      id: "basic",
      name: "Basic",
      description:
        "Understand how professional software is planned, developed, tested, and maintained.",

      topics: [
        {
          id: "software-development-fundamentals",
          title: "Software Development Fundamentals",
          description:
            "Understand the software-development process, developer responsibilities, common development workflows, and the principles behind maintainable software.",

          lesson: {
            sections: lessonSections(
              "Software Development Fundamentals",
              "Software development is the process of transforming requirements and ideas into working software through planning, implementation, testing, deployment, and maintenance.",
              "building a small web application, designing an API, implementing a feature, fixing a defect, and improving an existing codebase",
              "Software developers use these principles when working on websites, mobile applications, APIs, enterprise systems, automation tools, and cloud services."
            ),
          },

          practicals: createPracticals(
            "software-development-fundamentals",
            [
              {
                title: "Identify Development Stages",
                instructions:
                  "List the major stages involved in developing a software feature from requirement to release.",
                starterCode:
                  `// Software Development Stages
// Requirement:
// Planning:
// Implementation:
// Testing:
// Deployment:
// Maintenance:
`,
                solution:
                  `// Software Development Stages
// Requirement: Understand what needs to be built.
// Planning: Decide the approach and tasks.
// Implementation: Write the code.
// Testing: Verify expected behavior.
// Deployment: Release the feature.
// Maintenance: Fix and improve the software.
`,
                checks: [
                  { type: "contains", value: "Requirement" },
                  { type: "contains", value: "Testing" },
                ],
              },
              {
                title: "Create a Feature Plan",
                instructions:
                  "Create a simple development plan for adding a login feature to an application.",
                starterCode:
                  `// Login Feature Plan
// 1.
// 2.
// 3.
// 4.
// 5.
`,
                solution:
                  `// Login Feature Plan
// 1. Define login requirements.
// 2. Design the authentication flow.
// 3. Implement the login API and UI.
// 4. Test valid and invalid login cases.
// 5. Review and deploy the feature.
`,
                checks: [
                  { type: "contains", value: "Implement" },
                  { type: "contains", value: "Test" },
                ],
              },
              {
                title: "Identify Software Responsibilities",
                instructions:
                  "List common responsibilities of a software developer during a project.",
                starterCode:
                  `// Developer responsibilities
`,
                solution:
                  `// Developer responsibilities:
// Understand requirements
// Design solutions
// Write and review code
// Test features
// Debug problems
// Maintain software
`,
                checks: [
                  { type: "contains", value: "requirements" },
                  { type: "contains", value: "code" },
                ],
              },
              {
                title: "Feature Acceptance Checklist",
                instructions:
                  "Create a checklist that determines whether a feature is ready for review.",
                starterCode:
                  `// Feature readiness checklist
`,
                solution:
                  `// Feature readiness checklist:
// Requirement implemented
// Code reviewed
// Tests completed
// Errors handled
// Documentation updated
`,
                checks: [
                  { type: "contains", value: "reviewed" },
                  { type: "contains", value: "Tests" },
                ],
              },
              {
                title: "Debug a Small Feature",
                instructions:
                  "Create a small function containing a simple defect and correct the implementation.",
                starterCode:
                  `function calculateTotal(price, quantity) {
  return price + quantity;
}

console.log(calculateTotal(100, 2));
`,
                solution:
                  `function calculateTotal(price, quantity) {
  return price * quantity;
}

console.log(calculateTotal(100, 2));
`,
                checks: [
                  { type: "contains", value: "price * quantity" },
                ],
              },
              {
                title: "Development Workflow Document",
                instructions:
                  "Write a short workflow describing how you would take a small feature from requirement to deployment.",
                starterCode:
                  `// Feature development workflow
`,
                solution:
                  `// Feature development workflow:
// 1. Understand requirement
// 2. Break work into tasks
// 3. Implement
// 4. Test
// 5. Review
// 6. Deploy
// 7. Monitor
`,
                checks: [
                  { type: "contains", value: "Deploy" },
                  { type: "contains", value: "Monitor" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What is software development?",
              answer:
                "The process of designing, building, testing, deploying, and maintaining software.",
            },
            {
              question: "What should developers understand first?",
              answer:
                "The problem, requirements, constraints, and expected outcome.",
            },
            {
              question: "Why is testing important?",
              answer:
                "It verifies behavior and helps detect defects before release.",
            },
            {
              question: "What is maintenance?",
              answer:
                "Fixing, improving, updating, and supporting software after release.",
            },
            {
              question: "Why is code review useful?",
              answer:
                "It helps detect defects and improve code quality and consistency.",
            },
            {
              question: "What makes software maintainable?",
              answer:
                "Clear structure, readable code, appropriate design, testing, and documentation.",
            },
          ]),
        },

        {
          id: "sdlc-and-development-methodologies",
          title: "SDLC & Development Methodologies",
          description:
            "Understand the Software Development Life Cycle and common approaches such as Agile, Scrum, Kanban, and iterative development.",

          lesson: {
            sections: lessonSections(
              "SDLC & Development Methodologies",
              "The Software Development Life Cycle provides a structured way to plan, develop, test, deploy, and maintain software.",
              "requirements analysis, sprint planning, backlog management, iterative development, code review, testing, and release planning",
              "Development teams use these approaches to organize work, communicate progress, manage changing requirements, and deliver software incrementally."
            ),
          },

          practicals: createPracticals(
            "sdlc-and-development-methodologies",
            [
              {
                title: "Map the SDLC",
                instructions:
                  "Create a simple SDLC flow for developing an employee-management application.",
                starterCode:
                  `// SDLC flow
`,
                solution:
                  `// SDLC flow:
// Requirements
// Design
// Development
// Testing
// Deployment
// Maintenance
`,
                checks: [
                  { type: "contains", value: "Development" },
                  { type: "contains", value: "Testing" },
                ],
              },
              {
                title: "Create User Stories",
                instructions:
                  "Write three user stories for a task-management application.",
                starterCode:
                  `// User stories
`,
                solution:
                  `// As a user, I want to create a task so that I can track my work.
// As a user, I want to mark a task complete so that I know what is finished.
// As a user, I want to filter tasks so that I can find relevant work quickly.
`,
                checks: [
                  { type: "contains", value: "As a user" },
                ],
              },
              {
                title: "Create a Sprint Plan",
                instructions:
                  "Create a simple sprint plan for implementing a login feature.",
                starterCode:
                  `// Sprint plan
`,
                solution:
                  `// Sprint plan:
// Task 1: Login UI
// Task 2: Login API
// Task 3: Validation
// Task 4: Testing
// Task 5: Review
`,
                checks: [
                  { type: "contains", value: "Testing" },
                ],
              },
              {
                title: "Create a Kanban Board",
                instructions:
                  "Represent a simple Kanban board using JavaScript arrays.",
                starterCode:
                  `const backlog = [];
const inProgress = [];
const done = [];

// Add tasks.
`,
                solution:
                  `const backlog = ["Login", "Dashboard"];
const inProgress = ["Profile"];
const done = ["Signup"];

console.log(backlog, inProgress, done);
`,
                checks: [
                  { type: "contains", value: "inProgress" },
                ],
              },
              {
                title: "Handle Changing Requirements",
                instructions:
                  "Write a short plan for handling a requirement that changes during development.",
                starterCode:
                  `// Requirement change plan
`,
                solution:
                  `// Requirement change plan:
// 1. Understand the new requirement.
// 2. Identify affected work.
// 3. Discuss priority and impact.
// 4. Update tasks.
// 5. Implement and test the change.
`,
                checks: [
                  { type: "contains", value: "impact" },
                ],
              },
              {
                title: "Release Planning",
                instructions:
                  "Create a checklist for preparing a small feature for release.",
                starterCode:
                  `// Release checklist
`,
                solution:
                  `// Release checklist:
// Requirements confirmed
// Tests passed
// Code reviewed
// Documentation updated
// Deployment plan ready
// Monitoring available
`,
                checks: [
                  { type: "contains", value: "Deployment" },
                  { type: "contains", value: "Monitoring" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What does SDLC mean?",
              answer: "Software Development Life Cycle.",
            },
            {
              question: "What is Agile?",
              answer:
                "An iterative approach focused on collaboration, feedback, and incremental delivery.",
            },
            {
              question: "What is a sprint?",
              answer:
                "A time-boxed period in which a team works toward a selected set of goals.",
            },
            {
              question: "What is a backlog?",
              answer:
                "A prioritized collection of work items or requirements.",
            },
            {
              question: "What is Kanban?",
              answer:
                "A workflow-management approach that visualizes and limits work in progress.",
            },
            {
              question: "Why use iterative development?",
              answer:
                "It allows teams to deliver incrementally and respond to feedback and change.",
            },
          ]),
        },
      ],
    },

    {
      id: "core",
      name: "Core",
      description:
        "Develop practical collaboration, version-control, requirements, design, and project-organization skills.",

      topics: [
        {
          id: "git-and-version-control",
          title: "Git & Version Control",
          description:
            "Learn Git fundamentals, repositories, commits, branches, merging, pull requests, and collaborative version-control workflows.",

          lesson: {
            sections: lessonSections(
              "Git & Version Control",
              "Version control tracks changes to source code and allows developers to collaborate safely while maintaining project history.",
              "creating repositories, committing changes, branching features, merging work, resolving conflicts, and reviewing pull requests",
              "Git-based workflows are used by development teams to manage application source code, collaborate across branches, review changes, and maintain release history."
            ),
          },

          practicals: createPracticals(
            "git-and-version-control",
            [
              {
                title: "Initialize a Repository",
                instructions:
                  "Create a Git repository for a small project and make the initial commit.",
                starterCode:
                  `# Run these commands in a project directory
# git init
# git add .
# git commit -m "Initial commit"
`,
                solution:
                  `# Initialize repository
git init

# Stage files
git add .

# Create first commit
git commit -m "Initial commit"
`,
                checks: [
                  { type: "contains", value: "git init" },
                  { type: "contains", value: "git commit" },
                ],
              },
              {
                title: "Create a Feature Branch",
                instructions:
                  "Create a branch for implementing a new login feature.",
                starterCode:
                  `# Create a feature branch
`,
                solution:
                  `git checkout -b feature/login
`,
                checks: [
                  { type: "contains", value: "feature/login" },
                ],
              },
              {
                title: "Create Meaningful Commits",
                instructions:
                  "Write three meaningful Git commit messages for common development changes.",
                starterCode:
                  `# Commit messages
`,
                solution:
                  `# Add login form validation
# Fix dashboard loading error
# Update API documentation
`,
                checks: [
                  { type: "contains", value: "Fix" },
                ],
              },
              {
                title: "Merge a Feature",
                instructions:
                  "Write the Git commands required to merge a feature branch into the main branch.",
                starterCode:
                  `# Merge feature branch
`,
                solution:
                  `git checkout main
git pull
git merge feature/login
git push
`,
                checks: [
                  { type: "contains", value: "git merge" },
                ],
              },
              {
                title: "Resolve a Merge Conflict",
                instructions:
                  "Describe the basic steps used to resolve a Git merge conflict.",
                starterCode:
                  `# Merge conflict resolution
`,
                solution:
                  `# 1. Open the conflicting file.
// 2. Understand both changes.
// 3. Keep the correct implementation.
// 4. Remove conflict markers.
// 5. Test the result.
// 6. Commit the resolution.
`,
                checks: [
                  { type: "contains", value: "conflict" },
                  { type: "contains", value: "test" },
                ],
              },
              {
                title: "Pull Request Checklist",
                instructions:
                  "Create a checklist for submitting a professional pull request.",
                starterCode:
                  `// Pull request checklist
`,
                solution:
                  `// Pull request checklist:
// Clear title
// Description of changes
// Tests completed
// No unnecessary files
// Self-review completed
// Related issue referenced
`,
                checks: [
                  { type: "contains", value: "Tests" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What is version control?",
              answer:
                "A system for tracking changes and managing versions of files.",
            },
            {
              question: "What is Git?",
              answer:
                "A distributed version-control system commonly used for source code.",
            },
            {
              question: "What is a commit?",
              answer:
                "A recorded snapshot of changes in a repository.",
            },
            {
              question: "Why use branches?",
              answer:
                "To isolate work and develop features without directly changing the main branch.",
            },
            {
              question: "What is a pull request?",
              answer:
                "A request to review and merge changes into another branch.",
            },
            {
              question: "What should happen after resolving conflicts?",
              answer:
                "Review, test, stage, and commit the resolved changes.",
            },
          ]),
        },

        {
          id: "requirements-design-project-structure",
          title: "Requirements, Design & Project Structure",
          description:
            "Learn how to understand requirements, translate them into technical plans, design components, and organize software projects clearly.",

          lesson: {
            sections: lessonSections(
              "Requirements, Design & Project Structure",
              "Good software begins with clear requirements and a thoughtful design that divides responsibilities into understandable components.",
              "functional requirements, non-functional requirements, user stories, component diagrams, API planning, folder structures, and feature breakdown",
              "Teams use these practices before and during implementation to reduce misunderstandings, improve collaboration, and make software easier to maintain."
            ),
          },

          practicals: createPracticals(
            "requirements-design-project-structure",
            [
              {
                title: "Write Functional Requirements",
                instructions:
                  "Write five functional requirements for a simple task-management application.",
                starterCode:
                  `// Functional requirements
`,
                solution:
                  `// Functional requirements:
// Users can create tasks.
// Users can edit tasks.
// Users can delete tasks.
// Users can mark tasks complete.
// Users can filter tasks.
`,
                checks: [
                  { type: "contains", value: "create tasks" },
                  { type: "contains", value: "delete tasks" },
                ],
              },
              {
                title: "Write Non-Functional Requirements",
                instructions:
                  "Write non-functional requirements related to performance, security, reliability, and usability.",
                starterCode:
                  `// Non-functional requirements
`,
                solution:
                  `// Non-functional requirements:
// Performance: API responses should be fast.
// Security: Sensitive data must be protected.
// Reliability: The application should handle failures safely.
// Usability: Important actions should be easy to understand.
`,
                checks: [
                  { type: "contains", value: "Security" },
                  { type: "contains", value: "Performance" },
                ],
              },
              {
                title: "Design Components",
                instructions:
                  "Break a dashboard application into logical components.",
                starterCode:
                  `// Dashboard components
`,
                solution:
                  `// Dashboard components:
// Navbar
// Sidebar
// SummaryCards
// DataTable
// Filters
// UserProfile
`,
                checks: [
                  { type: "contains", value: "DataTable" },
                ],
              },
              {
                title: "Create a Project Structure",
                instructions:
                  "Create a sample folder structure for a frontend application.",
                starterCode:
                  `// Project structure
`,
                solution:
                  `// Project structure:
// src/
//   components/
//   pages/
//   services/
//   hooks/
//   utils/
//   assets/
`,
                checks: [
                  { type: "contains", value: "components" },
                  { type: "contains", value: "services" },
                ],
              },
              {
                title: "Map Requirement to Implementation",
                instructions:
                  "Choose one requirement and describe which components, APIs, and tests are needed.",
                starterCode:
                  `// Requirement mapping
`,
                solution:
                  `// Requirement: User login
// UI: LoginForm
// API: POST /login
// Validation: Email and password checks
// Test: Valid and invalid credentials
`,
                checks: [
                  { type: "contains", value: "POST /login" },
                ],
              },
              {
                title: "Technical Design Note",
                instructions:
                  "Write a short technical design note for a feature before implementation.",
                starterCode:
                  `// Technical design
// Requirement:
// Components:
// API:
// Data:
// Testing:
`,
                solution:
                  `// Technical design
// Requirement: Store user profile information.
// Components: ProfileForm and ProfilePage.
// API: GET and PUT profile endpoints.
// Data: User profile object.
// Testing: Validation and API error cases.
`,
                checks: [
                  { type: "contains", value: "Testing" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What is a functional requirement?",
              answer:
                "A requirement describing what the software should do.",
            },
            {
              question: "What is a non-functional requirement?",
              answer:
                "A requirement describing qualities such as performance, security, or reliability.",
            },
            {
              question: "Why design before implementation?",
              answer:
                "It helps clarify responsibilities and reduce unnecessary rework.",
            },
            {
              question: "Why organize project folders?",
              answer:
                "To make code easier to locate, understand, maintain, and scale.",
            },
            {
              question: "What is component responsibility?",
              answer:
                "The specific work or behavior that a component owns.",
            },
            {
              question: "What should technical design consider?",
              answer:
                "Requirements, architecture, data, interfaces, dependencies, testing, and constraints.",
            },
          ]),
        },
      ],
    },

    {
      id: "intermediate",
      name: "Intermediate",
      description:
        "Apply object-oriented design, clean-code practices, refactoring, and professional documentation techniques.",

      topics: [
        {
          id: "oop-and-design-principles",
          title: "Object-Oriented Programming & Design Principles",
          description:
            "Understand classes, objects, encapsulation, inheritance, polymorphism, abstraction, and practical software-design principles.",

          lesson: {
            sections: lessonSections(
              "Object-Oriented Programming & Design Principles",
              "Object-oriented programming organizes software around objects that combine data and behavior, while design principles help developers create flexible and maintainable systems.",
              "classes, objects, encapsulation, interfaces, inheritance, composition, dependency injection, and responsibility-driven design",
              "Object-oriented design is widely used in enterprise software, backend services, desktop applications, frameworks, and systems with complex domain models."
            ),
          },

          practicals: createPracticals(
            "oop-and-design-principles",
            [
              {
                title: "Create a Class",
                instructions:
                  "Create a class representing a user with properties and a method.",
                starterCode:
                  `class User {
  // Implement here.
}
`,
                solution:
                  `class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  introduce() {
    return \`User: \${this.name}\`;
  }
}
`,
                checks: [
                  { type: "contains", value: "constructor" },
                  { type: "contains", value: "introduce" },
                ],
              },
              {
                title: "Encapsulate Data",
                instructions:
                  "Create a class that controls access to an internal value through methods.",
                starterCode:
                  `class Account {
  // Implement here.
}
`,
                solution:
                  `class Account {
  constructor(balance) {
    this._balance = balance;
  }

  getBalance() {
    return this._balance;
  }

  deposit(amount) {
    if (amount > 0) {
      this._balance += amount;
    }
  }
}
`,
                checks: [
                  { type: "contains", value: "getBalance" },
                ],
              },
              {
                title: "Use Composition",
                instructions:
                  "Create a service that receives another object as a dependency.",
                starterCode:
                  `class NotificationService {
  // Implement here.
}
`,
                solution:
                  `class NotificationService {
  constructor(sender) {
    this.sender = sender;
  }

  send(message) {
    return this.sender.send(message);
  }
}
`,
                checks: [
                  { type: "contains", value: "sender" },
                ],
              },
              {
                title: "Model a Domain",
                instructions:
                  "Create classes representing a simple order and order item domain.",
                starterCode:
                  `class Order {
  // Implement here.
}

class OrderItem {
  // Implement here.
}
`,
                solution:
                  `class OrderItem {
  constructor(product, quantity) {
    this.product = product;
    this.quantity = quantity;
  }
}

class Order {
  constructor() {
    this.items = [];
  }

  addItem(item) {
    this.items.push(item);
  }
}
`,
                checks: [
                  { type: "contains", value: "OrderItem" },
                  { type: "contains", value: "addItem" },
                ],
              },
              {
                title: "Identify Responsibilities",
                instructions:
                  "Review a class design and identify whether it has too many responsibilities.",
                starterCode:
                  `// Review this design:
// User class handles login, email sending,
// database access, PDF generation, and reporting.
`,
                solution:
                  `// The class has too many responsibilities.
// Separate authentication, email, persistence,
// document generation, and reporting into focused components.
`,
                checks: [
                  { type: "contains", value: "Separate" },
                ],
              },
              {
                title: "Refactor for Better Design",
                instructions:
                  "Refactor a tightly coupled design by separating responsibilities.",
                starterCode:
                  `class Report {
  generate() {
    // Generate data and send email here.
  }
}
`,
                solution:
                  `class ReportGenerator {
  generate() {
    return "Report data";
  }
}

class EmailService {
  send(content) {
    console.log(content);
  }
}
`,
                checks: [
                  { type: "contains", value: "ReportGenerator" },
                  { type: "contains", value: "EmailService" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What is encapsulation?",
              answer:
                "Keeping data and behavior together while controlling access to internal state.",
            },
            {
              question: "What is inheritance?",
              answer:
                "A mechanism where one type derives behavior or structure from another.",
            },
            {
              question: "What is polymorphism?",
              answer:
                "Allowing different implementations to be used through a common interface or contract.",
            },
            {
              question: "What is composition?",
              answer:
                "Building objects from smaller collaborating objects or components.",
            },
            {
              question: "Why separate responsibilities?",
              answer:
                "It reduces coupling and makes software easier to test and maintain.",
            },
            {
              question: "Should every project use complex OOP?",
              answer:
                "No. Use the simplest design that appropriately meets the requirements.",
            },
          ]),
        },

        {
          id: "code-quality-refactoring-documentation",
          title: "Code Quality, Refactoring & Documentation",
          description:
            "Learn readable coding practices, refactoring techniques, documentation, code review, and maintainability principles.",

          lesson: {
            sections: lessonSections(
              "Code Quality, Refactoring & Documentation",
              "Code quality focuses on correctness, readability, maintainability, consistency, and appropriate complexity.",
              "renaming unclear variables, extracting functions, removing duplication, adding documentation, improving error handling, and reviewing code",
              "Development teams continuously refactor and document code to keep production codebases understandable and safe to change."
            ),
          },

          practicals: createPracticals(
            "code-quality-refactoring-documentation",
            [
              {
                title: "Improve Variable Names",
                instructions:
                  "Replace unclear variable names with meaningful names.",
                starterCode:
                  `const x = 100;
const y = 2;
const z = x * y;

console.log(z);
`,
                solution:
                  `const productPrice = 100;
const quantity = 2;
const totalPrice = productPrice * quantity;

console.log(totalPrice);
`,
                checks: [
                  { type: "contains", value: "totalPrice" },
                ],
              },
              {
                title: "Extract a Function",
                instructions:
                  "Extract repeated logic into a reusable function.",
                starterCode:
                  `const price1 = 100;
const tax1 = price1 * 0.18;

const price2 = 200;
const tax2 = price2 * 0.18;

console.log(tax1, tax2);
`,
                solution:
                  `function calculateTax(price) {
  return price * 0.18;
}

const tax1 = calculateTax(100);
const tax2 = calculateTax(200);

console.log(tax1, tax2);
`,
                checks: [
                  { type: "contains", value: "calculateTax" },
                ],
              },
              {
                title: "Remove Duplication",
                instructions:
                  "Identify duplicated logic and replace it with reusable code.",
                starterCode:
                  `function createAdmin() {
  return {
    role: "admin",
    active: true,
  };
}

function createEditor() {
  return {
    role: "editor",
    active: true,
  };
}
`,
                solution:
                  `function createUser(role) {
  return {
    role,
    active: true,
  };
}

const admin = createUser("admin");
const editor = createUser("editor");
`,
                checks: [
                  { type: "contains", value: "createUser" },
                ],
              },
              {
                title: "Write Function Documentation",
                instructions:
                  "Add concise documentation explaining a function's purpose, input, and output.",
                starterCode:
                  `function calculateDiscount(price, percentage) {
  return price - price * percentage;
}
`,
                solution:
                  `/**
 * Calculates a discounted price.
 * @param {number} price Original price.
 * @param {number} percentage Discount percentage.
 * @returns {number} Discounted price.
 */
function calculateDiscount(price, percentage) {
  return price - price * percentage;
}
`,
                checks: [
                  { type: "contains", value: "@param" },
                  { type: "contains", value: "@returns" },
                ],
              },
              {
                title: "Review Code Quality",
                instructions:
                  "Review a small code snippet and identify readability, duplication, and maintainability problems.",
                starterCode:
                  `function p(a,b){
  return a*b;
}
`,
                solution:
                  `// Improved version
function calculateTotal(price, quantity) {
  return price * quantity;
}
`,
                checks: [
                  { type: "contains", value: "calculateTotal" },
                ],
              },
              {
                title: "Create a Refactoring Plan",
                instructions:
                  "Write a short plan for improving a large and difficult-to-maintain function.",
                starterCode:
                  `// Refactoring plan
`,
                solution:
                  `// Refactoring plan:
// 1. Understand existing behavior.
// 2. Add or verify tests.
// 3. Identify responsibilities.
// 4. Extract smaller functions.
// 5. Remove duplication.
// 6. Run tests after each change.
// 7. Review the final implementation.
`,
                checks: [
                  { type: "contains", value: "tests" },
                  { type: "contains", value: "duplication" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What is refactoring?",
              answer:
                "Improving internal code structure without intentionally changing its behavior.",
            },
            {
              question: "Why use meaningful names?",
              answer:
                "They make code easier to understand and maintain.",
            },
            {
              question: "Why remove duplication?",
              answer:
                "It reduces maintenance effort and lowers the risk of inconsistent changes.",
            },
            {
              question: "What is code review?",
              answer:
                "A structured examination of code changes before or after integration.",
            },
            {
              question: "When should code be documented?",
              answer:
                "When explanations help developers understand important behavior, decisions, or interfaces.",
            },
            {
              question: "Should comments explain every line?",
              answer:
                "No. Prefer clear code and comments that explain important reasoning or non-obvious behavior.",
            },
          ]),
        },
      ],
    },

    {
      id: "advanced",
      name: "Advanced",
      description:
        "Understand architecture, design patterns, scalability, and the decisions required for larger software systems.",

      topics: [
        {
          id: "architecture-design-patterns-scalability",
          title: "Software Architecture, Design Patterns & Scalability",
          description:
            "Learn architectural thinking, common design patterns, separation of concerns, scalability, and trade-offs in software-system design.",

          lesson: {
            sections: lessonSections(
              "Software Architecture, Design Patterns & Scalability",
              "Software architecture defines how major components interact, while design patterns provide reusable approaches to recurring design problems.",
              "layered architecture, MVC, repository patterns, dependency injection, service-oriented design, caching, horizontal scaling, and load balancing",
              "These concepts are used when designing APIs, web applications, distributed services, enterprise systems, and applications expected to grow in users or data."
            ),
          },

          practicals: createPracticals(
            "architecture-design-patterns-scalability",
            [
              {
                title: "Design Application Layers",
                instructions:
                  "Create a simple layered architecture for a web application.",
                starterCode:
                  `// Application layers
`,
                solution:
                  `// Application layers:
// Presentation -> UI and request handling
// Service -> Business logic
// Repository -> Data access
// Database -> Persistent storage
`,
                checks: [
                  { type: "contains", value: "Service" },
                  { type: "contains", value: "Repository" },
                ],
              },
              {
                title: "Create a Repository",
                instructions:
                  "Create a simple repository abstraction for retrieving users.",
                starterCode:
                  `class UserRepository {
  // Implement here.
}
`,
                solution:
                  `class UserRepository {
  constructor(database) {
    this.database = database;
  }

  findById(id) {
    return this.database.find(id);
  }
}
`,
                checks: [
                  { type: "contains", value: "findById" },
                ],
              },
              {
                title: "Apply Dependency Injection",
                instructions:
                  "Create a service that receives its dependency instead of creating it internally.",
                starterCode:
                  `class UserService {
  // Implement here.
}
`,
                solution:
                  `class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  getUser(id) {
    return this.userRepository.findById(id);
  }
}
`,
                checks: [
                  { type: "contains", value: "userRepository" },
                ],
              },
              {
                title: "Design a Cache",
                instructions:
                  "Design a simple caching layer for frequently requested data.",
                starterCode:
                  `const cache = new Map();

// Design cache behavior.
`,
                solution:
                  `const cache = new Map();

function getCached(key, loader) {
  if (cache.has(key)) {
    return cache.get(key);
  }

  const value = loader();
  cache.set(key, value);
  return value;
}
`,
                checks: [
                  { type: "contains", value: "cache.has" },
                ],
              },
              {
                title: "Identify Scaling Options",
                instructions:
                  "Write possible approaches for scaling an application as traffic increases.",
                starterCode:
                  `// Scaling approaches
`,
                solution:
                  `// Scaling approaches:
// Optimize slow operations
// Add caching
// Use database indexes
// Scale application instances
// Use load balancing
// Move expensive work to background jobs
`,
                checks: [
                  { type: "contains", value: "load balancing" },
                  { type: "contains", value: "caching" },
                ],
              },
              {
                title: "Architecture Decision Record",
                instructions:
                  "Write a short architecture decision record explaining one technical decision and its trade-offs.",
                starterCode:
                  `// Architecture Decision
// Context:
// Decision:
// Benefits:
// Trade-offs:
`,
                solution:
                  `// Architecture Decision
// Context: The API receives repeated expensive requests.
// Decision: Add a caching layer.
// Benefits: Lower processing time and reduced backend load.
// Trade-offs: Cache invalidation and additional memory usage.
`,
                checks: [
                  { type: "contains", value: "Trade-offs" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What is software architecture?",
              answer:
                "The high-level structure and interaction of major software components.",
            },
            {
              question: "What is a design pattern?",
              answer:
                "A reusable approach to a recurring software-design problem.",
            },
            {
              question: "What is separation of concerns?",
              answer:
                "Dividing software so different responsibilities remain appropriately separated.",
            },
            {
              question: "What is dependency injection?",
              answer:
                "Providing a component's dependencies from outside instead of creating them internally.",
            },
            {
              question: "What is scalability?",
              answer:
                "The ability of a system to handle increased workload effectively.",
            },
            {
              question: "Why document architecture decisions?",
              answer:
                "To preserve context, reasoning, alternatives, and trade-offs for future developers.",
            },
          ]),
        },
      ],
    },

    {
      id: "industry-practical",
      name: "Industry / Practical",
      description:
        "Combine professional development practices to build, maintain, review, and improve production software.",

      topics: [
        {
          id: "building-maintaining-production-software",
          title: "Building & Maintaining Production Software",
          description:
            "Apply requirements, version control, architecture, coding practices, testing, debugging, documentation, deployment, and maintenance to realistic production software.",

          lesson: {
            sections: lessonSections(
              "Building & Maintaining Production Software",
              "Production software requires more than working code. Developers must consider reliability, security, testing, maintainability, observability, deployment, and future changes.",
              "building a feature from a requirement, creating a Git branch, implementing an API, writing tests, reviewing code, deploying changes, monitoring behavior, and fixing production defects",
              "Professional teams use these practices to develop applications that can be safely released, monitored, improved, and maintained over time."
            ),
          },

          practicals: createPracticals(
            "building-maintaining-production-software",
            [
              {
                title: "Plan a Production Feature",
                instructions:
                  "Create an end-to-end implementation plan for a user-profile feature.",
                starterCode:
                  `// Production feature plan
`,
                solution:
                  `// Production feature plan:
// 1. Confirm requirements
// 2. Design API and data model
// 3. Create Git branch
// 4. Implement frontend and backend
// 5. Add validation and error handling
// 6. Write tests
// 7. Review code
// 8. Deploy
// 9. Monitor
`,
                checks: [
                  { type: "contains", value: "validation" },
                  { type: "contains", value: "Monitor" },
                ],
              },
              {
                title: "Production Error Handling",
                instructions:
                  "Create a function that safely handles an expected failure.",
                starterCode:
                  `function loadUser(id) {
  // Add safe error handling.
}
`,
                solution:
                  `function loadUser(id) {
  try {
    if (!id) {
      throw new Error("User ID is required");
    }

    return { id };
  } catch (error) {
    console.error("Unable to load user:", error.message);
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
                title: "Production Logging Plan",
                instructions:
                  "Create a basic logging plan for an application.",
                starterCode:
                  `// Logging plan
`,
                solution:
                  `// Logging plan:
// INFO -> Important application events
// WARN -> Recoverable unusual conditions
// ERROR -> Failed operations
// Include timestamps and useful context.
// Never log passwords or sensitive secrets.
`,
                checks: [
                  { type: "contains", value: "ERROR" },
                  { type: "contains", value: "secrets" },
                ],
              },
              {
                title: "Code Review Simulation",
                instructions:
                  "Review a hypothetical feature and list questions you would ask before approving it.",
                starterCode:
                  `// Code review questions
`,
                solution:
                  `// Code review questions:
// Does the implementation meet requirements?
// Is the code readable?
// Are edge cases handled?
// Are tests included?
// Are errors handled safely?
// Are unnecessary changes avoided?
`,
                checks: [
                  { type: "contains", value: "edge cases" },
                  { type: "contains", value: "tests" },
                ],
              },
              {
                title: "Production Incident Plan",
                instructions:
                  "Create a basic response plan for a production feature that suddenly starts failing.",
                starterCode:
                  `// Incident response plan
`,
                solution:
                  `// Incident response plan:
// 1. Confirm the incident.
// 2. Assess impact.
// 3. Check logs and monitoring.
// 4. Identify recent changes.
// 5. Mitigate the issue.
// 6. Restore service.
// 7. Investigate the root cause.
// 8. Document the incident.
`,
                checks: [
                  { type: "contains", value: "Mitigate" },
                  { type: "contains", value: "root cause" },
                ],
              },
              {
                title: "Production Software Final Review",
                instructions:
                  "Create a final checklist for releasing a software feature into production.",
                starterCode:
                  `// Production release checklist
`,
                solution:
                  `// Production release checklist:
// Requirements verified
// Code reviewed
// Tests passed
// Security considerations reviewed
// Error handling verified
// Documentation updated
// Deployment plan ready
// Monitoring configured
// Rollback plan available
`,
                checks: [
                  { type: "contains", value: "Rollback" },
                  { type: "contains", value: "Monitoring" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What makes production software different?",
              answer:
                "It must consider reliability, security, monitoring, deployment, maintenance, and scale.",
            },
            {
              question: "Why is error handling important?",
              answer:
                "It prevents failures from becoming uncontrolled application behavior.",
            },
            {
              question: "What should production logs provide?",
              answer:
                "Useful context about events, warnings, failures, and system behavior.",
            },
            {
              question: "Why have a rollback plan?",
              answer:
                "It provides a controlled way to recover from a problematic release.",
            },
            {
              question: "What should a production review include?",
              answer:
                "Requirements, code quality, tests, security, errors, deployment, and monitoring.",
            },
            {
              question: "What is root-cause analysis?",
              answer:
                "Investigating the underlying reason a failure occurred rather than only treating its symptom.",
            },
          ]),
        },
      ],
    },
  ],
};

export default softwareDevelopment;