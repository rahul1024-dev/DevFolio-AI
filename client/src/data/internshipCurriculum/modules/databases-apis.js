const lessonSections = (topic, focus, examples, realWorld) => [
  {
    title: "Explanation",
    content:
      `${topic} is an important part of Databases & APIs. ${focus} This topic helps developers understand how application data is stored, retrieved, validated, and exchanged between software components.`,
  },
  {
    title: "Why it is used",
    content:
      `Developers use ${topic} to build applications that can reliably store, process, retrieve, and exchange data. Understanding this topic helps create maintainable, secure, and scalable backend systems.`,
  },
  {
    title: "How it works",
    content:
      `A typical workflow involves defining the data or API requirement, selecting an appropriate structure, implementing the operation, validating inputs, handling errors, testing the result, and monitoring the behavior.`,
  },
  {
    title: "Syntax / structure",
    content:
      `The exact syntax depends on the database, programming language, or API framework being used. Focus on the structure of requests, responses, queries, schemas, models, and the relationships between application components.`,
  },
  {
    title: "Syntax explanation",
    content:
      `Break the implementation into smaller parts. Identify the request or query, required fields, validation rules, processing logic, returned data, error conditions, and how the result is consumed by the application.`,
  },
  {
    title: "Examples",
    content:
      `Practical examples include ${examples}. Start with a small implementation, verify the result, test invalid cases, and improve the implementation using appropriate database and API practices.`,
  },
  {
    title: "When / where to use",
    content:
      `Use ${topic} whenever an application needs persistent data, structured data access, communication between services, or a reliable interface between frontend and backend components.`,
  },
  {
    title: "Common mistakes",
    content:
      `Common mistakes include poor data modeling, missing validation, exposing sensitive information, inefficient queries, incorrect HTTP behavior, weak error handling, missing indexes, and failing to test edge cases.`,
  },
  {
    title: "Real-world usage",
    content:
      `${realWorld} Professional teams combine these practices with authentication, authorization, security, testing, monitoring, backups, documentation, and deployment workflows.`,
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

const databasesApis = {
  id: "databases-apis",
  name: "Databases & APIs",
  icon: "🗄️",
  description:
    "Learn database fundamentals, SQL, MongoDB, data modeling, REST APIs, Express, validation, security, optimization, documentation, and production API development.",

  levels: [
    {
      id: "basic",
      name: "Basic",
      description:
        "Understand databases, data storage, SQL, MongoDB, and fundamental CRUD operations.",

      topics: [
        {
          id: "database-fundamentals",
          title: "Database Fundamentals",
          description:
            "Understand databases, persistent data, records, queries, database systems, and the role of data storage in software applications.",

          lesson: {
            sections: lessonSections(
              "Database Fundamentals",
              "A database is a structured system used to store, organize, retrieve, and manage application data.",
              "storing users, products, orders, employee records, application settings, and transaction information",
              "Almost every production application uses some form of persistent data storage, from small web applications to large enterprise systems."
            ),
          },

          practicals: createPracticals("database-fundamentals", [
            {
              title: "Identify Database Data",
              instructions:
                "Identify the data that a simple e-commerce application would need to store.",
              starterCode:
                `// E-commerce database data
`,
              solution:
                `// E-commerce database data:
// Users
// Products
// Orders
// Payments
// Addresses
`,
              checks: [
                { type: "contains", value: "Users" },
                { type: "contains", value: "Products" },
              ],
            },
            {
              title: "Design a User Record",
              instructions:
                "Create a JavaScript object representing a basic user record.",
              starterCode:
                `const user = {
  // Add fields.
};
`,
              solution:
                `const user = {
  id: 1,
  name: "Rahul",
  email: "rahul@example.com",
  createdAt: new Date(),
};
`,
              checks: [
                { type: "contains", value: "email" },
                { type: "contains", value: "createdAt" },
              ],
            },
            {
              title: "Identify CRUD Operations",
              instructions:
                "Map common application actions to CRUD operations.",
              starterCode:
                `// CRUD mapping
`,
              solution:
                `// Create -> Add a user
// Read -> Get a user
// Update -> Edit a user
// Delete -> Remove a user
`,
              checks: [
                { type: "contains", value: "Create" },
                { type: "contains", value: "Delete" },
              ],
            },
            {
              title: "Create a Data Table",
              instructions:
                "Represent a simple employee table using JavaScript objects.",
              starterCode:
                `const employees = [];
`,
              solution:
                `const employees = [
  { id: 1, name: "Asha", department: "HR" },
  { id: 2, name: "Ravi", department: "Engineering" },
];
`,
              checks: [
                { type: "contains", value: "department" },
              ],
            },
            {
              title: "Identify Persistent Data",
              instructions:
                "Separate persistent data from temporary application state.",
              starterCode:
                `// Persistent:
// Temporary:
`,
              solution:
                `// Persistent:
// User account
// Orders
// Product catalog

// Temporary:
// Current form input
// UI loading state
// Selected tab
`,
              checks: [
                { type: "contains", value: "Persistent" },
                { type: "contains", value: "Temporary" },
              ],
            },
            {
              title: "Database Requirement Note",
              instructions:
                "Write a short database requirement for a task-management application.",
              starterCode:
                `// Database requirement
`,
              solution:
                `// Database requirement:
// Store users and their tasks.
// Each task belongs to a user.
// Tasks must support creation, updates, completion, and deletion.
`,
              checks: [
                { type: "contains", value: "users" },
                { type: "contains", value: "tasks" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What is a database?",
              answer:
                "A system used to store, organize, retrieve, and manage data.",
            },
            {
              question: "Why use persistent storage?",
              answer:
                "To retain important application data beyond a temporary program execution.",
            },
            {
              question: "What does CRUD mean?",
              answer:
                "Create, Read, Update, and Delete.",
            },
            {
              question: "What is a record?",
              answer:
                "A stored collection of related data representing an entity or item.",
            },
            {
              question: "Why model data carefully?",
              answer:
                "Good data modeling improves correctness, maintainability, and efficient access.",
            },
            {
              question: "Where are databases used?",
              answer:
                "Web apps, mobile apps, enterprise systems, APIs, analytics, and many other systems.",
            },
          ]),
        },

        {
          id: "relational-vs-nosql",
          title: "Relational vs NoSQL Databases",
          description:
            "Understand the differences between relational and NoSQL databases and learn when different database models are appropriate.",

          lesson: {
            sections: lessonSections(
              "Relational vs NoSQL Databases",
              "Relational databases organize data into tables and relationships, while NoSQL databases use models such as documents, key-value pairs, graphs, or wide columns.",
              "SQL databases, document databases, MongoDB collections, relational tables, references, embedded documents, and flexible schemas",
              "Teams choose database technologies based on data relationships, consistency requirements, query patterns, scalability needs, and application characteristics."
            ),
          },

          practicals: createPracticals("relational-vs-nosql", [
            {
              title: "Compare Database Models",
              instructions:
                "Create a short comparison between relational and document databases.",
              starterCode:
                `// Database comparison
`,
              solution:
                `// Relational:
// Data stored in tables
// Strong relationship modeling
// SQL queries

// Document:
// Data stored as documents
// Flexible document structure
// Document-oriented queries
`,
              checks: [
                { type: "contains", value: "Relational" },
                { type: "contains", value: "Document" },
              ],
            },
            {
              title: "Model a Relational Order",
              instructions:
                "Identify tables that could represent customers, products, and orders.",
              starterCode:
                `// Tables
`,
              solution:
                `// Tables:
// Customers
// Products
// Orders
// OrderItems
`,
              checks: [
                { type: "contains", value: "Orders" },
                { type: "contains", value: "OrderItems" },
              ],
            },
            {
              title: "Model a Document Order",
              instructions:
                "Create a document-style representation of an order.",
              starterCode:
                `const order = {
  // Add fields.
};
`,
              solution:
                `const order = {
  orderId: 101,
  customer: {
    name: "Rahul",
    email: "rahul@example.com",
  },
  items: [
    { product: "Laptop", quantity: 1 },
  ],
};
`,
              checks: [
                { type: "contains", value: "items" },
                { type: "contains", value: "customer" },
              ],
            },
            {
              title: "Choose a Database",
              instructions:
                "Choose a suitable database approach for a highly relational banking system and explain why.",
              starterCode:
                `// Choice:
`,
              solution:
                `// Choice: Relational database
// Reason: Banking systems commonly require strong relationships,
// transactions, consistency, and structured queries.
`,
              checks: [
                { type: "contains", value: "Relational" },
                { type: "contains", value: "transactions" },
              ],
            },
            {
              title: "Choose a Document Database",
              instructions:
                "Choose a suitable database approach for flexible product documents.",
              starterCode:
                `// Choice:
`,
              solution:
                `// Choice: Document database
// Reason: Products may contain different attributes and can benefit
// from a flexible document structure.
`,
              checks: [
                { type: "contains", value: "Document" },
              ],
            },
            {
              title: "Database Decision Note",
              instructions:
                "Write a short decision note explaining how you would choose between SQL and NoSQL.",
              starterCode:
                `// Database decision
`,
              solution:
                `// Database decision:
// Consider data relationships.
// Consider consistency requirements.
// Consider query patterns.
// Consider scalability.
// Consider team expertise and operational requirements.
`,
              checks: [
                { type: "contains", value: "consistency" },
                { type: "contains", value: "scalability" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What is a relational database?",
              answer:
                "A database that organizes data into tables and relationships.",
            },
            {
              question: "What is a NoSQL database?",
              answer:
                "A broad group of databases using models other than traditional relational tables.",
            },
            {
              question: "What is MongoDB?",
              answer:
                "A document-oriented NoSQL database.",
            },
            {
              question: "When are relationships especially important?",
              answer:
                "When application data has strong connections and consistency requirements.",
            },
            {
              question: "Does NoSQL mean no structure?",
              answer:
                "No. NoSQL systems still have data models and application-level rules.",
            },
            {
              question: "How should teams choose a database?",
              answer:
                "Based on data, query patterns, consistency, scale, requirements, and operational needs.",
            },
          ]),
        },
      ],
    },

    {
      id: "core",
      name: "Core",
      description:
        "Build practical SQL, MongoDB, schema, model, querying, and data-validation skills.",

      topics: [
        {
          id: "sql-basics",
          title: "SQL Basics",
          description:
            "Learn SELECT, INSERT, UPDATE, DELETE, filtering, ordering, and fundamental SQL query concepts.",

          lesson: {
            sections: lessonSections(
              "SQL Basics",
              "SQL is a language used to interact with relational databases and retrieve or modify structured data.",
              "SELECT queries, WHERE filters, INSERT statements, UPDATE statements, DELETE statements, ORDER BY, and LIMIT",
              "SQL is used in application backends, reporting systems, analytics, enterprise software, and database administration."
            ),
          },

          practicals: createPracticals("sql-basics", [
            {
              title: "Select Records",
              instructions:
                "Write a SQL query that retrieves all users.",
              starterCode:
                `-- Write SQL here
`,
              solution:
                `SELECT * FROM users;
`,
              checks: [
                { type: "contains", value: "SELECT" },
                { type: "contains", value: "users" },
              ],
            },
            {
              title: "Filter Records",
              instructions:
                "Write a query that finds users with a specific email.",
              starterCode:
                `-- Write SQL here
`,
              solution:
                `SELECT * FROM users
WHERE email = 'rahul@example.com';
`,
              checks: [
                { type: "contains", value: "WHERE" },
                { type: "contains", value: "email" },
              ],
            },
            {
              title: "Insert a Record",
              instructions:
                "Write a query that inserts a new user.",
              starterCode:
                `-- Write SQL here
`,
              solution:
                `INSERT INTO users (name, email)
VALUES ('Rahul', 'rahul@example.com');
`,
              checks: [
                { type: "contains", value: "INSERT INTO" },
              ],
            },
            {
              title: "Update a Record",
              instructions:
                "Write a query that updates a user's name.",
              starterCode:
                `-- Write SQL here
`,
              solution:
                `UPDATE users
SET name = 'Rahul Reddy'
WHERE id = 1;
`,
              checks: [
                { type: "contains", value: "UPDATE" },
                { type: "contains", value: "WHERE" },
              ],
            },
            {
              title: "Delete a Record",
              instructions:
                "Write a query that deletes a user by ID.",
              starterCode:
                `-- Write SQL here
`,
              solution:
                `DELETE FROM users
WHERE id = 1;
`,
              checks: [
                { type: "contains", value: "DELETE FROM" },
              ],
            },
            {
              title: "Sort and Limit Results",
              instructions:
                "Write a query that returns the five newest users.",
              starterCode:
                `-- Write SQL here
`,
              solution:
                `SELECT *
FROM users
ORDER BY created_at DESC
LIMIT 5;
`,
              checks: [
                { type: "contains", value: "ORDER BY" },
                { type: "contains", value: "LIMIT 5" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What is SQL?",
              answer:
                "A language used to interact with relational databases.",
            },
            {
              question: "What does SELECT do?",
              answer:
                "Retrieves data from a database.",
            },
            {
              question: "What does WHERE do?",
              answer:
                "Filters rows according to a condition.",
            },
            {
              question: "What does INSERT do?",
              answer:
                "Adds new records to a table.",
            },
            {
              question: "What does UPDATE do?",
              answer:
                "Modifies existing records.",
            },
            {
              question: "Why use LIMIT?",
              answer:
                "To restrict the number of returned rows.",
            },
          ]),
        },

        {
          id: "mongodb-fundamentals",
          title: "MongoDB Fundamentals",
          description:
            "Understand MongoDB databases, collections, documents, ObjectIds, flexible documents, and basic MongoDB operations.",

          lesson: {
            sections: lessonSections(
              "MongoDB Fundamentals",
              "MongoDB is a document-oriented database where data is stored as BSON documents inside collections.",
              "databases, collections, documents, ObjectIds, insertOne, find, updateOne, and deleteOne",
              "MongoDB is commonly used in web applications, Node.js backends, prototypes, content systems, and applications that benefit from document-oriented data."
            ),
          },

          practicals: createPracticals("mongodb-fundamentals", [
            {
              title: "Create a MongoDB Document",
              instructions:
                "Create a JavaScript object representing a MongoDB-style user document.",
              starterCode:
                `const user = {
  // Add fields.
};
`,
              solution:
                `const user = {
  name: "Rahul",
  email: "rahul@example.com",
  role: "student",
};
`,
              checks: [
                { type: "contains", value: "name" },
                { type: "contains", value: "email" },
              ],
            },
            {
              title: "Insert a Document",
              instructions:
                "Write the MongoDB command to insert a user document.",
              starterCode:
                `// MongoDB command
`,
              solution:
                `db.users.insertOne({
  name: "Rahul",
  email: "rahul@example.com"
});
`,
              checks: [
                { type: "contains", value: "insertOne" },
              ],
            },
            {
              title: "Find Documents",
              instructions:
                "Write a MongoDB query that finds users with a specific role.",
              starterCode:
                `// MongoDB query
`,
              solution:
                `db.users.find({
  role: "student"
});
`,
              checks: [
                { type: "contains", value: "find" },
              ],
            },
            {
              title: "Update a Document",
              instructions:
                "Write a MongoDB query that changes a user's role.",
              starterCode:
                `// MongoDB query
`,
              solution:
                `db.users.updateOne(
  { email: "rahul@example.com" },
  { $set: { role: "developer" } }
);
`,
              checks: [
                { type: "contains", value: "$set" },
              ],
            },
            {
              title: "Delete a Document",
              instructions:
                "Write a MongoDB query that deletes a user by email.",
              starterCode:
                `// MongoDB query
`,
              solution:
                `db.users.deleteOne({
  email: "rahul@example.com"
});
`,
              checks: [
                { type: "contains", value: "deleteOne" },
              ],
            },
            {
              title: "Design a Product Collection",
              instructions:
                "Create a small MongoDB-style product document.",
              starterCode:
                `const product = {
  // Add fields.
};
`,
              solution:
                `const product = {
  name: "Laptop",
  price: 65000,
  category: "Electronics",
  stock: 10,
};
`,
              checks: [
                { type: "contains", value: "price" },
                { type: "contains", value: "stock" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What is MongoDB?",
              answer:
                "A document-oriented NoSQL database.",
            },
            {
              question: "What is a collection?",
              answer:
                "A group of related MongoDB documents.",
            },
            {
              question: "What is a document?",
              answer:
                "A BSON-based record containing fields and values.",
            },
            {
              question: "What does find do?",
              answer:
                "Retrieves documents matching a query.",
            },
            {
              question: "What does $set do?",
              answer:
                "Sets or updates field values in a MongoDB update.",
            },
            {
              question: "What is an ObjectId?",
              answer:
                "A commonly used unique identifier type for MongoDB documents.",
            },
          ]),
        },
      ],
    },

    {
      id: "intermediate",
      name: "Intermediate",
      description:
        "Build database-backed APIs using schemas, models, REST, Express, validation, and structured request handling.",

      topics: [
        {
          id: "mongoose-schemas-models",
          title: "Mongoose Schemas & Models",
          description:
            "Learn how Mongoose schemas and models define and interact with MongoDB data in Node.js applications.",

          lesson: {
            sections: lessonSections(
              "Mongoose Schemas & Models",
              "Mongoose provides a structured way to define MongoDB data models and interact with collections from Node.js applications.",
              "schemas, models, validation rules, defaults, required fields, timestamps, and model queries",
              "Node.js applications commonly use Mongoose to organize MongoDB access and apply consistent data rules at the application layer."
            ),
          },

          practicals: createPracticals("mongoose-schemas-models", [
            {
              title: "Create a User Schema",
              instructions:
                "Create a Mongoose schema containing name and email fields.",
              starterCode:
                `import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  // Add fields.
});
`,
              solution:
                `import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
});
`,
              checks: [
                { type: "contains", value: "mongoose.Schema" },
                { type: "contains", value: "required" },
              ],
            },
            {
              title: "Create a Model",
              instructions:
                "Create a User model from a Mongoose schema.",
              starterCode:
                `const userSchema = {};
// Create model
`,
              solution:
                `const User = mongoose.model("User", userSchema);
`,
              checks: [
                { type: "contains", value: "mongoose.model" },
              ],
            },
            {
              title: "Add Defaults",
              instructions:
                "Add a default role and timestamp field to a schema.",
              starterCode:
                `const userSchema = new mongoose.Schema({
  // Add defaults.
});
`,
              solution:
                `const userSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      default: "user",
    },
  },
  {
    timestamps: true,
  }
);
`,
              checks: [
                { type: "contains", value: "default" },
                { type: "contains", value: "timestamps" },
              ],
            },
            {
              title: "Validate Email",
              instructions:
                "Add a basic validation rule requiring an email value.",
              starterCode:
                `const userSchema = new mongoose.Schema({
  email: {
    type: String,
  },
});
`,
              solution:
                `const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    lowercase: true,
  },
});
`,
              checks: [
                { type: "contains", value: "required" },
                { type: "contains", value: "lowercase" },
              ],
            },
            {
              title: "Create a Query",
              instructions:
                "Write a Mongoose query that finds users by role.",
              starterCode:
                `// Mongoose query
`,
              solution:
                `const users = await User.find({
  role: "developer",
});
`,
              checks: [
                { type: "contains", value: "User.find" },
              ],
            },
            {
              title: "Create a Mongoose Data Model",
              instructions:
                "Design a product schema suitable for a simple store application.",
              starterCode:
                `const productSchema = new mongoose.Schema({
  // Add fields.
});
`,
              solution:
                `const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  stock: {
    type: Number,
    default: 0,
  },
});
`,
              checks: [
                { type: "contains", value: "price" },
                { type: "contains", value: "min" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What is Mongoose?",
              answer:
                "A Node.js library commonly used to model and interact with MongoDB.",
            },
            {
              question: "What is a schema?",
              answer:
                "A definition describing the structure and rules for application data.",
            },
            {
              question: "What is a model?",
              answer:
                "A Mongoose object used to interact with a MongoDB collection.",
            },
            {
              question: "Why use required validation?",
              answer:
                "To prevent required fields from being omitted.",
            },
            {
              question: "Why use timestamps?",
              answer:
                "To automatically track document creation and update times.",
            },
            {
              question: "Where should data validation happen?",
              answer:
                "At appropriate application boundaries and, where applicable, database constraints.",
            },
          ]),
        },

        {
          id: "rest-api-fundamentals",
          title: "REST API Fundamentals",
          description:
            "Understand REST principles, resources, HTTP methods, status codes, requests, responses, and API design.",

          lesson: {
            sections: lessonSections(
              "REST API Fundamentals",
              "A REST-style API exposes resources through HTTP endpoints so different parts of an application or different systems can communicate.",
              "GET, POST, PUT, PATCH, DELETE, resources, JSON responses, status codes, and endpoint design",
              "REST APIs are widely used between frontend applications, backend services, mobile apps, third-party integrations, and distributed systems."
            ),
          },

          practicals: createPracticals("rest-api-fundamentals", [
            {
              title: "Design User Endpoints",
              instructions:
                "Design REST endpoints for creating, reading, updating, and deleting users.",
              starterCode:
                `// User API endpoints
`,
              solution:
                `// GET /api/users
// GET /api/users/:id
// POST /api/users
// PUT /api/users/:id
// DELETE /api/users/:id
`,
              checks: [
                { type: "contains", value: "GET /api/users" },
                { type: "contains", value: "POST /api/users" },
              ],
            },
            {
              title: "Choose HTTP Methods",
              instructions:
                "Map common operations to appropriate HTTP methods.",
              starterCode:
                `// Method mapping
`,
              solution:
                `// Retrieve -> GET
// Create -> POST
// Replace -> PUT
// Partial update -> PATCH
// Delete -> DELETE
`,
              checks: [
                { type: "contains", value: "GET" },
                { type: "contains", value: "POST" },
              ],
            },
            {
              title: "Create a JSON Response",
              instructions:
                "Create a JSON-style response for a successful user request.",
              starterCode:
                `const response = {};
`,
              solution:
                `const response = {
  success: true,
  data: {
    id: 1,
    name: "Rahul",
  },
};
`,
              checks: [
                { type: "contains", value: "success" },
                { type: "contains", value: "data" },
              ],
            },
            {
              title: "Design Error Responses",
              instructions:
                "Create a consistent JSON error response structure.",
              starterCode:
                `const errorResponse = {};
`,
              solution:
                `const errorResponse = {
  success: false,
  error: {
    code: "VALIDATION_ERROR",
    message: "Invalid input",
  },
};
`,
              checks: [
                { type: "contains", value: "VALIDATION_ERROR" },
              ],
            },
            {
              title: "Select Status Codes",
              instructions:
                "Choose suitable HTTP status codes for success, validation failure, missing resource, and server failure.",
              starterCode:
                `// Status codes
`,
              solution:
                `// Success -> 200
// Created -> 201
// Validation error -> 400
// Unauthorized -> 401
// Forbidden -> 403
// Not found -> 404
// Server error -> 500
`,
              checks: [
                { type: "contains", value: "404" },
                { type: "contains", value: "500" },
              ],
            },
            {
              title: "Create an API Contract",
              instructions:
                "Document one API endpoint including method, URL, request, response, and possible errors.",
              starterCode:
                `// API contract
`,
              solution:
                `// API contract
// Method: POST
// URL: /api/users
// Request: name, email
// Response: created user
// Errors: validation failure, duplicate email, server failure
`,
              checks: [
                { type: "contains", value: "POST" },
                { type: "contains", value: "Response" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What is an API?",
              answer:
                "A defined interface that allows software components to communicate.",
            },
            {
              question: "What is REST?",
              answer:
                "An architectural style commonly used for resource-oriented web APIs.",
            },
            {
              question: "What does GET usually do?",
              answer:
                "Retrieves a resource or collection of resources.",
            },
            {
              question: "What does POST usually do?",
              answer:
                "Creates a new resource or triggers a server-side operation.",
            },
            {
              question: "What does 404 mean?",
              answer:
                "The requested resource could not be found.",
            },
            {
              question: "Why design consistent responses?",
              answer:
                "It makes APIs easier for clients to understand, integrate, and maintain.",
            },
          ]),
        },
      ],
    },

    {
      id: "advanced",
      name: "Advanced",
      description:
        "Learn database optimization, API security, performance, consistency, indexing, and reliable backend practices.",

      topics: [
        {
          id: "database-indexing-query-optimization",
          title: "Database Indexing & Query Optimization",
          description:
            "Understand indexes, query efficiency, execution patterns, and techniques for improving database performance.",

          lesson: {
            sections: lessonSections(
              "Database Indexing & Query Optimization",
              "Database performance depends heavily on efficient data access. Indexes can accelerate suitable queries while also introducing storage and write costs.",
              "single-field indexes, compound indexes, filtering, sorting, query analysis, projection, pagination, and avoiding unnecessary database work",
              "Production applications use indexes and query optimization to keep response times acceptable as data volume and traffic grow."
            ),
          },

          practicals: createPracticals("database-indexing-query-optimization", [
            {
              title: "Identify an Index Candidate",
              instructions:
                "Identify fields that may benefit from indexes in a user collection.",
              starterCode:
                `// Index candidates
`,
              solution:
                `// Index candidates:
// email -> frequently searched
// createdAt -> sorting and filtering
// organizationId -> frequently filtered
`,
              checks: [
                { type: "contains", value: "email" },
                { type: "contains", value: "createdAt" },
              ],
            },
            {
              title: "Create a MongoDB Index",
              instructions:
                "Write a MongoDB command to index the email field.",
              starterCode:
                `// MongoDB index
`,
              solution:
                `db.users.createIndex({
  email: 1
});
`,
              checks: [
                { type: "contains", value: "createIndex" },
              ],
            },
            {
              title: "Create a Compound Index",
              instructions:
                "Create a compound index for organization and creation date.",
              starterCode:
                `// Compound index
`,
              solution:
                `db.users.createIndex({
  organizationId: 1,
  createdAt: -1
});
`,
              checks: [
                { type: "contains", value: "organizationId" },
                { type: "contains", value: "createdAt" },
              ],
            },
            {
              title: "Avoid Unnecessary Data",
              instructions:
                "Describe how returning only required fields can improve database operations.",
              starterCode:
                `// Optimization note
`,
              solution:
                `// Optimization note:
// Request only fields required by the client.
// This reduces transferred data and can reduce processing work.
`,
              checks: [
                { type: "contains", value: "required" },
              ],
            },
            {
              title: "Design Pagination",
              instructions:
                "Write a simple pagination formula for page number and page size.",
              starterCode:
                `const page = 2;
const limit = 10;

// Calculate skip.
`,
              solution:
                `const page = 2;
const limit = 10;

const skip = (page - 1) * limit;

console.log(skip);
`,
              checks: [
                { type: "contains", value: "skip" },
              ],
            },
            {
              title: "Query Optimization Checklist",
              instructions:
                "Create a checklist for investigating a slow database query.",
              starterCode:
                `// Query optimization checklist
`,
              solution:
                `// Query optimization checklist:
// Check query filters
// Check indexes
// Inspect query execution
// Limit returned fields
// Add pagination
// Avoid unnecessary queries
`,
              checks: [
                { type: "contains", value: "indexes" },
                { type: "contains", value: "pagination" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What is a database index?",
              answer:
                "A data structure that can speed up suitable database lookups.",
            },
            {
              question: "Can indexes have a cost?",
              answer:
                "Yes. They consume storage and can increase write overhead.",
            },
            {
              question: "What is pagination?",
              answer:
                "Returning data in smaller pages instead of retrieving everything at once.",
            },
            {
              question: "Why avoid unnecessary fields?",
              answer:
                "It can reduce processing and network transfer.",
            },
            {
              question: "What is query optimization?",
              answer:
                "Improving how a database operation retrieves or processes data.",
            },
            {
              question: "Should every field be indexed?",
              answer:
                "No. Indexes should support actual query patterns and requirements.",
            },
          ]),
        },

        {
          id: "api-security-validation",
          title: "API Security, Validation & Error Handling",
          description:
            "Learn secure API practices including input validation, authentication-aware access, sanitization, safe errors, and abuse protection.",

          lesson: {
            sections: lessonSections(
              "API Security, Validation & Error Handling",
              "APIs must treat incoming requests as untrusted and enforce validation, authentication, authorization, safe error handling, and appropriate protection against abuse.",
              "schema validation, authentication middleware, authorization checks, sanitization, rate limiting, secure error responses, and security headers",
              "Production APIs use these controls to protect user data, prevent unauthorized actions, reduce abuse, and make failures predictable."
            ),
          },

          practicals: createPracticals("api-security-validation", [
            {
              title: "Validate Required Input",
              instructions:
                "Create a function that rejects a request when required fields are missing.",
              starterCode:
                `function validateUser(input) {
  // Implement validation.
}
`,
              solution:
                `function validateUser(input) {
  if (!input.name || !input.email) {
    return {
      valid: false,
      message: "Name and email are required",
    };
  }

  return { valid: true };
}
`,
              checks: [
                { type: "contains", value: "required" },
                { type: "contains", value: "valid" },
              ],
            },
            {
              title: "Protect a Route",
              instructions:
                "Describe the basic flow for protecting an authenticated API route.",
              starterCode:
                `// Protected route flow
`,
              solution:
                `// Protected route flow:
// 1. Receive request
// 2. Verify authentication
// 3. Identify user
// 4. Check authorization
// 5. Execute operation
// 6. Return safe response
`,
              checks: [
                { type: "contains", value: "authorization" },
              ],
            },
            {
              title: "Create Safe Errors",
              instructions:
                "Create an error response that does not expose internal implementation details.",
              starterCode:
                `const error = {};
`,
              solution:
                `const error = {
  success: false,
  message: "Something went wrong",
};
`,
              checks: [
                { type: "contains", value: "Something went wrong" },
              ],
            },
            {
              title: "Rate Limiting Plan",
              instructions:
                "Create a basic plan for protecting a login API from excessive requests.",
              starterCode:
                `// Rate limiting plan
`,
              solution:
                `// Rate limiting plan:
// Track requests by client or account.
// Set a reasonable request limit.
// Temporarily reject excessive requests.
// Log suspicious activity.
// Return an appropriate HTTP response.
`,
              checks: [
                { type: "contains", value: "request limit" },
              ],
            },
            {
              title: "Sensitive Data Review",
              instructions:
                "Identify sensitive information that should not be returned unnecessarily from an API.",
              starterCode:
                `// Sensitive fields
`,
              solution:
                `// Sensitive fields:
// Password hashes
// Authentication secrets
// Private tokens
// Internal security details
`,
              checks: [
                { type: "contains", value: "Password" },
                { type: "contains", value: "tokens" },
              ],
            },
            {
              title: "API Security Checklist",
              instructions:
                "Create a security checklist for a production API.",
              starterCode:
                `// API security checklist
`,
              solution:
                `// API security checklist:
// Authentication
// Authorization
// Input validation
// Secure error handling
// Rate limiting
// HTTPS
// Security logging
// Secret protection
`,
              checks: [
                { type: "contains", value: "Authentication" },
                { type: "contains", value: "HTTPS" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "Why validate API input?",
              answer:
                "To reject invalid or unsafe data before processing it.",
            },
            {
              question: "What is authorization?",
              answer:
                "Checking whether an authenticated user is allowed to perform an action.",
            },
            {
              question: "Why avoid detailed server errors?",
              answer:
                "Detailed internal errors can expose implementation or security information.",
            },
            {
              question: "What is rate limiting?",
              answer:
                "Restricting how frequently requests can be made.",
            },
            {
              question: "Why protect secrets?",
              answer:
                "Exposed secrets can allow unauthorized access to systems or data.",
            },
            {
              question: "Should APIs trust client input?",
              answer:
                "No. Client input should be treated as untrusted and validated.",
            },
          ]),
        },
      ],
    },

    {
      id: "industry-practical",
      name: "Industry / Practical",
      description:
        "Build and document a production-style database-backed REST API using professional backend practices.",

      topics: [
        {
          id: "production-database-backed-rest-api",
          title: "Production Database-Backed REST API",
          description:
            "Combine database design, models, REST endpoints, validation, security, error handling, testing, documentation, and performance into a realistic backend project.",

          lesson: {
            sections: lessonSections(
              "Production Database-Backed REST API",
              "A production API connects application logic with persistent data while enforcing validation, security, reliability, performance, and maintainability.",
              "designing resources, creating schemas, implementing controllers, connecting services to databases, validating requests, handling errors, documenting endpoints, and testing APIs",
              "Backend teams use these practices to build reliable APIs for web applications, mobile applications, internal tools, integrations, and production services."
            ),
          },

          practicals: createPracticals("production-database-backed-rest-api", [
            {
              title: "Design the API",
              instructions:
                "Design endpoints for a task-management API.",
              starterCode:
                `// Task API
`,
              solution:
                `// Task API
// GET /api/tasks
// GET /api/tasks/:id
// POST /api/tasks
// PATCH /api/tasks/:id
// DELETE /api/tasks/:id
`,
              checks: [
                { type: "contains", value: "/api/tasks" },
                { type: "contains", value: "POST" },
              ],
            },
            {
              title: "Design the Task Schema",
              instructions:
                "Create a schema structure for tasks.",
              starterCode:
                `const taskSchema = {};
`,
              solution:
                `const taskSchema = {
  title: "String",
  description: "String",
  completed: "Boolean",
  userId: "ObjectId",
  createdAt: "Date",
};
`,
              checks: [
                { type: "contains", value: "completed" },
                { type: "contains", value: "userId" },
              ],
            },
            {
              title: "Create Controller Logic",
              instructions:
                "Write pseudocode for creating a task through an API controller.",
              starterCode:
                `// Create task controller
`,
              solution:
                `// Create task controller:
// 1. Read request body
// 2. Validate input
// 3. Identify authenticated user
// 4. Create task
// 5. Save to database
// 6. Return created task
`,
              checks: [
                { type: "contains", value: "Validate" },
                { type: "contains", value: "database" },
              ],
            },
            {
              title: "Create API Error Handling",
              instructions:
                "Create a consistent error-handling structure for API failures.",
              starterCode:
                `function handleApiError(error) {
  // Implement.
}
`,
              solution:
                `function handleApiError(error) {
  console.error(error);

  return {
    success: false,
    message: "Unable to complete the request",
  };
}
`,
              checks: [
                { type: "contains", value: "success" },
                { type: "contains", value: "Unable" },
              ],
            },
            {
              title: "API Documentation",
              instructions:
                "Document the create-task endpoint.",
              starterCode:
                `// API documentation
`,
              solution:
                `// POST /api/tasks
// Purpose: Create a task
// Authentication: Required
// Body: title, description
// Response: Created task
// Errors: Validation failure, unauthorized, server error
`,
              checks: [
                { type: "contains", value: "Authentication" },
                { type: "contains", value: "Response" },
              ],
            },
            {
              title: "Production API Final Project",
              instructions:
                "Create a complete implementation plan for a task-management REST API backed by a database.",
              starterCode:
                `// Final project plan
`,
              solution:
                `// Final project plan:
// 1. Define requirements
// 2. Design data model
// 3. Configure database
// 4. Implement REST routes
// 5. Add controllers and services
// 6. Add validation
// 7. Add authentication and authorization
// 8. Add error handling
// 9. Test endpoints
// 10. Document API
// 11. Deploy and monitor
`,
              checks: [
                { type: "contains", value: "authentication" },
                { type: "contains", value: "Deploy" },
                { type: "contains", value: "monitor" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What makes an API production-ready?",
              answer:
                "Reliable data handling, validation, security, testing, documentation, monitoring, and maintainability.",
            },
            {
              question: "Why separate routes and controllers?",
              answer:
                "It keeps HTTP handling and business logic organized and maintainable.",
            },
            {
              question: "Why document APIs?",
              answer:
                "Documentation helps developers understand and integrate the API correctly.",
            },
            {
              question: "Why test database-backed APIs?",
              answer:
                "To verify data operations, validation, errors, authorization, and expected responses.",
            },
            {
              question: "What should deployment consider?",
              answer:
                "Configuration, secrets, database connectivity, security, monitoring, and rollback.",
            },
            {
              question: "What is the goal of API monitoring?",
              answer:
                "To detect errors, performance problems, availability issues, and unusual behavior.",
            },
          ]),
        },
      ],
    },
  ],
};

export default databasesApis;