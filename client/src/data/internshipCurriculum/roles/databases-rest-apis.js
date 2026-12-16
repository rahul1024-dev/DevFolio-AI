const makePractical = (id, title, instructions, starterCode, solution, checks) => ({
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
    "Build the foundation of databases, SQL, MongoDB, data modeling, and APIs.",

  topics: [
    makeTopic({
      id: "database-fundamentals",
      title: "Database Fundamentals",
      description:
        "Understand databases, records, tables, documents, and basic data storage concepts.",

      explanation:
        "A database is an organized system for storing and retrieving information. Applications use databases instead of keeping important data only in application memory. Databases can be relational, such as MySQL and PostgreSQL, or document-oriented, such as MongoDB.",

      why:
        "Databases allow applications to persist user accounts, products, orders, transactions, messages, and other information even after the server restarts.",

      how:
        "An application sends a query or database operation to a database system. The database processes the operation and returns the requested data or confirms the change.",

      syntax:
        "Relational: DATABASE → TABLE → ROW → COLUMN\nDocument: DATABASE → COLLECTION → DOCUMENT → FIELD",

      syntaxExplanation:
        "Relational databases organize structured data into tables and rows. Document databases store flexible JSON-like documents inside collections.",

      examples:
        "Users table: id, name, email\nMongoDB document: { name: 'Rahul', email: 'rahul@example.com' }",

      usage:
        "Use databases whenever application data must survive server restarts or be shared between multiple users and application instances.",

      mistakes:
        "Storing sensitive data directly in source code, confusing a database with a table, and failing to design relationships or validation rules.",

      realWorld:
        "DevFolio-AI can use a database to store users, resumes, portfolios, internship progress, and generated content.",

      practicals: [
        makePractical(
          "database-fundamentals-1",
          "Identify Database Components",
          "Create a JavaScript object representing a user record.",
          `const user = {};`,
          `const user = {
  id: 1,
  name: "Rahul",
  email: "rahul@example.com"
};`,
          [
            { type: "contains", value: "name" },
            { type: "contains", value: "email" },
          ]
        ),
        makePractical(
          "database-fundamentals-2",
          "Create Product Records",
          "Create an array containing two product records.",
          `const products = [];`,
          `const products = [
  { id: 1, name: "Laptop", price: 55000 },
  { id: 2, name: "Mouse", price: 800 }
];`,
          [
            { type: "contains", value: "Laptop" },
            { type: "contains", value: "Mouse" },
          ]
        ),
        makePractical(
          "database-fundamentals-3",
          "Represent an Order",
          "Create an order object with an id, userId and total.",
          `const order = {};`,
          `const order = {
  id: 101,
  userId: 1,
  total: 2500
};`,
          [
            { type: "contains", value: "userId" },
            { type: "contains", value: "total" },
          ]
        ),
        makePractical(
          "database-fundamentals-4",
          "Find a Record",
          "Find a user by id from an array.",
          `const users = [
  { id: 1, name: "Rahul" },
  { id: 2, name: "Anil" }
];`,
          `const users = [
  { id: 1, name: "Rahul" },
  { id: 2, name: "Anil" }
];

const user = users.find((item) => item.id === 1);`,
          [{ type: "contains", value: "find" }]
        ),
        makePractical(
          "database-fundamentals-5",
          "Update a Record",
          "Update the name of a user.",
          `const user = {
  id: 1,
  name: "Old Name"
};`,
          `const user = {
  id: 1,
  name: "Old Name"
};

user.name = "Rahul";`,
          [{ type: "contains", value: 'user.name = "Rahul"' }]
        ),
        makePractical(
          "database-fundamentals-6",
          "Delete a Record",
          "Remove a product from an array using filter().",
          `const products = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Mouse" }
];`,
          `const products = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Mouse" }
];

const remaining = products.filter((product) => product.id !== 2);`,
          [{ type: "contains", value: "filter" }]
        ),
      ],

      quickChecks: [
        {
          question: "What is the purpose of a database?",
          answer: "To persist and organize application data.",
        },
        {
          question: "What is a record?",
          answer: "A stored unit of related data.",
        },
        {
          question: "Name two database types.",
          answer: "Relational and document databases.",
        },
      ],
    }),

    makeTopic({
      id: "sql-basics",
      title: "SQL Basics",
      description:
        "Learn SELECT, INSERT, UPDATE, DELETE, WHERE, ORDER BY, and basic SQL queries.",

      explanation:
        "SQL is a language used to communicate with relational databases. It allows developers to create, read, update, and delete structured data.",

      why:
        "SQL is widely used in business applications where structured relationships, transactions, and reliable querying are important.",

      how:
        "A SQL client sends a statement to the database server. The database parses the statement, executes it, and returns rows or a result describing the change.",

      syntax:
        "SELECT column FROM table WHERE condition;\nINSERT INTO table (...) VALUES (...);\nUPDATE table SET column = value WHERE condition;\nDELETE FROM table WHERE condition;",

      syntaxExplanation:
        "SELECT reads data, INSERT creates rows, UPDATE modifies rows, and DELETE removes rows.",

      examples:
        "SELECT * FROM users;\nSELECT name FROM users WHERE id = 1;\nINSERT INTO users (name,email) VALUES ('Rahul','rahul@example.com');",

      usage:
        "Use SQL for relational systems such as PostgreSQL, MySQL, and SQL Server.",

      mistakes:
        "Forgetting WHERE in UPDATE or DELETE statements can modify or delete every row.",

      realWorld:
        "A company dashboard can use SQL to retrieve customers, orders, payments, and reports.",

      practicals: [
        makePractical(
          "sql-basics-1",
          "Select Users",
          "Write a query that selects all users.",
          "",
          `SELECT * FROM users;`,
          [{ type: "contains", value: "SELECT * FROM users" }]
        ),
        makePractical(
          "sql-basics-2",
          "Filter Users",
          "Find the user whose id is 1.",
          "",
          `SELECT * FROM users WHERE id = 1;`,
          [{ type: "contains", value: "WHERE id = 1" }]
        ),
        makePractical(
          "sql-basics-3",
          "Insert User",
          "Insert a user named Rahul.",
          "",
          `INSERT INTO users (name, email)
VALUES ('Rahul', 'rahul@example.com');`,
          [{ type: "contains", value: "INSERT INTO users" }]
        ),
        makePractical(
          "sql-basics-4",
          "Update User",
          "Update the user's email address.",
          "",
          `UPDATE users
SET email = 'new@example.com'
WHERE id = 1;`,
          [{ type: "contains", value: "UPDATE users" }]
        ),
        makePractical(
          "sql-basics-5",
          "Delete User",
          "Delete a user by id.",
          "",
          `DELETE FROM users
WHERE id = 1;`,
          [{ type: "contains", value: "DELETE FROM users" }]
        ),
        makePractical(
          "sql-basics-6",
          "Sort Users",
          "Sort users by name.",
          "",
          `SELECT * FROM users
ORDER BY name ASC;`,
          [{ type: "contains", value: "ORDER BY name" }]
        ),
      ],

      quickChecks: [
        {
          question: "What does SELECT do?",
          answer: "Reads data.",
        },
        {
          question: "What does INSERT do?",
          answer: "Creates rows.",
        },
        {
          question: "Why is WHERE important?",
          answer: "It limits which rows are affected.",
        },
      ],
    }),

    makeTopic({
      id: "mongodb-basics",
      title: "MongoDB Basics",
      description:
        "Understand MongoDB databases, collections, documents, and basic CRUD operations.",

      explanation:
        "MongoDB is a document-oriented database that stores BSON documents. Documents resemble JSON objects and can contain nested structures and arrays.",

      why:
        "MongoDB is useful when applications need flexible document structures and JavaScript-friendly data handling.",

      how:
        "MongoDB stores documents inside collections. Applications use drivers or libraries such as Mongoose to insert, query, update, and delete documents.",

      syntax:
        "db.users.insertOne({ name: 'Rahul' })\ndb.users.find({ name: 'Rahul' })",

      syntaxExplanation:
        "insertOne creates a document and find retrieves matching documents.",

      examples:
        `db.users.insertOne({
  name: "Rahul",
  email: "rahul@example.com"
});`,

      usage:
        "Use MongoDB for applications with document-oriented data and flexible schemas.",

      mistakes:
        "Treating MongoDB exactly like SQL, storing uncontrolled document structures, and failing to index common queries.",

      realWorld:
        "A portfolio platform can store a portfolio document containing projects, skills, links, and profile information.",

      practicals: [
        makePractical(
          "mongodb-basics-1",
          "Insert a Document",
          "Create a MongoDB user document.",
          "",
          `db.users.insertOne({
  name: "Rahul",
  email: "rahul@example.com"
});`,
          [{ type: "contains", value: "insertOne" }]
        ),
        makePractical(
          "mongodb-basics-2",
          "Find Documents",
          "Find users with the name Rahul.",
          "",
          `db.users.find({
  name: "Rahul"
});`,
          [{ type: "contains", value: "find" }]
        ),
        makePractical(
          "mongodb-basics-3",
          "Find One Document",
          "Find one user by email.",
          "",
          `db.users.findOne({
  email: "rahul@example.com"
});`,
          [{ type: "contains", value: "findOne" }]
        ),
        makePractical(
          "mongodb-basics-4",
          "Update a Document",
          "Update Rahul's name.",
          "",
          `db.users.updateOne(
  { email: "rahul@example.com" },
  { $set: { name: "Rahul Reddy" } }
);`,
          [{ type: "contains", value: "updateOne" }]
        ),
        makePractical(
          "mongodb-basics-5",
          "Delete a Document",
          "Delete a user by email.",
          "",
          `db.users.deleteOne({
  email: "rahul@example.com"
});`,
          [{ type: "contains", value: "deleteOne" }]
        ),
        makePractical(
          "mongodb-basics-6",
          "Create a Nested Document",
          "Create a user with a nested profile object.",
          "",
          `db.users.insertOne({
  name: "Rahul",
  profile: {
    city: "Hyderabad",
    role: "Developer"
  }
});`,
          [{ type: "contains", value: "profile" }]
        ),
      ],

      quickChecks: [
        {
          question: "What does MongoDB store?",
          answer: "BSON documents.",
        },
        {
          question: "What is a collection?",
          answer: "A group of MongoDB documents.",
        },
        {
          question: "Which operation creates a document?",
          answer: "insertOne or insertMany.",
        },
      ],
    }),

    makeTopic({
      id: "mongoose-models-schemas",
      title: "Mongoose Models & Schemas",
      description:
        "Learn how Mongoose schemas and models structure MongoDB application data.",

      explanation:
        "Mongoose is an ODM for MongoDB. A schema describes the structure and validation rules of documents, while a model provides methods for interacting with a MongoDB collection.",

      why:
        "Mongoose gives Node.js applications structured models, validation, middleware, and convenient database operations.",

      how:
        "A schema defines fields and types. A model is created from that schema and is then used to create, query, update, and delete documents.",

      syntax:
        `const userSchema = new mongoose.Schema({
  name: String,
  email: String
});

const User = mongoose.model("User", userSchema);`,

      syntaxExplanation:
        "The schema defines document structure and mongoose.model creates a model connected to a collection.",

      examples:
        `const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  }
});`,

      usage:
        "Use Mongoose when a Node.js application uses MongoDB and needs application-level schemas and validation.",

      mistakes:
        "Using incorrect field types, forgetting required validation, and creating duplicate model definitions during development.",

      realWorld:
        "DevFolio-AI can define User, Resume, Portfolio, and InternshipProgress models using Mongoose.",

      practicals: [
        makePractical(
          "mongoose-models-1",
          "Create a Schema",
          "Create a user schema.",
          "",
          `const userSchema = new mongoose.Schema({
  name: String,
  email: String
});`,
          [{ type: "contains", value: "mongoose.Schema" }]
        ),
        makePractical(
          "mongoose-models-2",
          "Add Required Validation",
          "Make the name field required.",
          "",
          `const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  }
});`,
          [{ type: "contains", value: "required: true" }]
        ),
        makePractical(
          "mongoose-models-3",
          "Create a Model",
          "Create a User model.",
          "",
          `const User = mongoose.model("User", userSchema);`,
          [{ type: "contains", value: "mongoose.model" }]
        ),
        makePractical(
          "mongoose-models-4",
          "Create a Document",
          "Create a new user document.",
          "",
          `const user = new User({
  name: "Rahul",
  email: "rahul@example.com"
});`,
          [{ type: "contains", value: "new User" }]
        ),
        makePractical(
          "mongoose-models-5",
          "Add Default Value",
          "Add an active field with a default value.",
          "",
          `const userSchema = new mongoose.Schema({
  active: {
    type: Boolean,
    default: true
  }
});`,
          [{ type: "contains", value: "default: true" }]
        ),
        makePractical(
          "mongoose-models-6",
          "Add Enum Validation",
          "Allow only user or admin roles.",
          "",
          `role: {
  type: String,
  enum: ["user", "admin"],
  default: "user"
}`,
          [{ type: "contains", value: "enum" }]
        ),
      ],

      quickChecks: [
        {
          question: "What is a Mongoose schema?",
          answer: "A definition of document structure and validation.",
        },
        {
          question: "What is a model?",
          answer: "An interface for interacting with a collection.",
        },
        {
          question: "What does required do?",
          answer: "It validates that a field is provided.",
        },
      ],
    }),

    makeTopic({
      id: "database-crud-apis",
      title: "Database CRUD APIs",
      description:
        "Connect CRUD database operations to Express API endpoints.",

      explanation:
        "CRUD means Create, Read, Update, and Delete. Backend APIs commonly expose HTTP endpoints that perform these operations against a database.",

      why:
        "Most backend applications need endpoints for creating, retrieving, modifying, and deleting persistent data.",

      how:
        "An HTTP request reaches an Express route, the controller validates the input, performs a database operation, and sends a response.",

      syntax:
        `router.post("/users", createUser);
router.get("/users", getUsers);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);`,

      syntaxExplanation:
        "POST commonly creates data, GET reads it, PUT/PATCH updates it, and DELETE removes it.",

      examples:
        "POST /api/users\nGET /api/users\nGET /api/users/:id\nPUT /api/users/:id\nDELETE /api/users/:id",

      usage:
        "Use CRUD APIs for resources such as users, products, resumes, projects, and orders.",

      mistakes:
        "Returning incorrect status codes, skipping validation, exposing database errors, and accepting uncontrolled request data.",

      realWorld:
        "A resume builder can expose CRUD endpoints for creating and editing resumes.",

      practicals: [
        makePractical(
          "crud-apis-1",
          "Create POST Route",
          "Create a POST route for users.",
          "",
          `router.post("/users", createUser);`,
          [{ type: "contains", value: 'router.post("/users"' }]
        ),
        makePractical(
          "crud-apis-2",
          "Create GET Route",
          "Create a GET route for users.",
          "",
          `router.get("/users", getUsers);`,
          [{ type: "contains", value: 'router.get("/users"' }]
        ),
        makePractical(
          "crud-apis-3",
          "Get Resource by ID",
          "Create a route using an id parameter.",
          "",
          `router.get("/users/:id", getUserById);`,
          [{ type: "contains", value: ":id" }]
        ),
        makePractical(
          "crud-apis-4",
          "Update Resource",
          "Create a PUT route.",
          "",
          `router.put("/users/:id", updateUser);`,
          [{ type: "contains", value: "router.put" }]
        ),
        makePractical(
          "crud-apis-5",
          "Delete Resource",
          "Create a DELETE route.",
          "",
          `router.delete("/users/:id", deleteUser);`,
          [{ type: "contains", value: "router.delete" }]
        ),
        makePractical(
          "crud-apis-6",
          "Return Created Status",
          "Return HTTP 201 after creating a resource.",
          "",
          `res.status(201).json({
  message: "User created"
});`,
          [{ type: "contains", value: "201" }]
        ),
      ],

      quickChecks: [
        {
          question: "What does CRUD stand for?",
          answer: "Create, Read, Update, Delete.",
        },
        {
          question: "Which method commonly creates a resource?",
          answer: "POST.",
        },
        {
          question: "Which method commonly deletes a resource?",
          answer: "DELETE.",
        },
      ],
    }),

    makeTopic({
      id: "database-validation",
      title: "Database Validation",
      description:
        "Validate application data before storing it in a database.",

      explanation:
        "Validation ensures incoming data satisfies application requirements before it is stored or processed.",

      why:
        "Validation prevents malformed, incomplete, or invalid data from entering the database.",

      how:
        "Request data is checked against rules such as required fields, data types, lengths, formats, and allowed values.",

      syntax:
        `if (!email) {
  return res.status(400).json({
    message: "Email is required"
  });
}`,

      syntaxExplanation:
        "The server checks input before performing the database operation and returns an appropriate client error when validation fails.",

      examples:
        "Email validation, password length validation, required names, positive prices, valid dates, and allowed role values.",

      usage:
        "Use validation on every API endpoint that accepts user-controlled data.",

      mistakes:
        "Validating only in the frontend, trusting client input, and returning vague validation messages.",

      realWorld:
        "Registration APIs validate email, password, name, and other account fields before creating a user.",

      practicals: [
        makePractical(
          "validation-1",
          "Validate Required Name",
          "Reject a request when name is missing.",
          "",
          `if (!name) {
  return res.status(400).json({
    message: "Name is required"
  });
}`,
          [{ type: "contains", value: "Name is required" }]
        ),
        makePractical(
          "validation-2",
          "Validate Email",
          "Check that an email exists.",
          "",
          `if (!email || !email.includes("@")) {
  return res.status(400).json({
    message: "Valid email is required"
  });
}`,
          [{ type: "contains", value: "includes" }]
        ),
        makePractical(
          "validation-3",
          "Validate Positive Price",
          "Reject a negative price.",
          "",
          `if (price < 0) {
  return res.status(400).json({
    message: "Price must be positive"
  });
}`,
          [{ type: "contains", value: "price < 0" }]
        ),
        makePractical(
          "validation-4",
          "Validate Role",
          "Allow only user and admin roles.",
          "",
          `const allowedRoles = ["user", "admin"];

if (!allowedRoles.includes(role)) {
  return res.status(400).json({
    message: "Invalid role"
  });
}`,
          [{ type: "contains", value: "allowedRoles" }]
        ),
        makePractical(
          "validation-5",
          "Validate String Length",
          "Require a username of at least three characters.",
          "",
          `if (!username || username.length < 3) {
  return res.status(400).json({
    message: "Username is too short"
  });
}`,
          [{ type: "contains", value: "length < 3" }]
        ),
        makePractical(
          "validation-6",
          "Validate Before Database Save",
          "Place validation before saving a user.",
          "",
          `if (!email) {
  return res.status(400).json({
    message: "Email is required"
  });
}

await User.create({
  name,
  email
});`,
          [{ type: "contains", value: "User.create" }]
        ),
      ],

      quickChecks: [
        {
          question: "Why validate API input?",
          answer: "To prevent invalid data from being processed or stored.",
        },
        {
          question: "Should frontend validation be enough?",
          answer: "No. The backend must validate too.",
        },
        {
          question: "What status commonly represents invalid input?",
          answer: "400 Bad Request.",
        },
      ],
    }),

    makeTopic({
      id: "database-errors",
      title: "Database Error Handling",
      description:
        "Handle database failures safely in backend applications.",

      explanation:
        "Database operations can fail because of connection problems, invalid queries, validation errors, duplicate keys, or unavailable services.",

      why:
        "Proper error handling prevents crashes and avoids exposing internal database information to users.",

      how:
        "Database operations are placed inside controlled asynchronous error handling and converted into useful HTTP responses.",

      syntax:
        `try {
  const users = await User.find();
  res.json(users);
} catch (error) {
  res.status(500).json({
    message: "Database operation failed"
  });
}`,

      syntaxExplanation:
        "The try block performs the database operation. The catch block handles failures and returns a safe response.",

      examples:
        "Connection failures, duplicate email errors, invalid ObjectId errors, and validation failures.",

      usage:
        "Use error handling around database calls in controllers and service layers.",

      mistakes:
        "Sending raw error objects to clients, hiding every error as 404, and failing to log useful server-side information.",

      realWorld:
        "Production applications should log database failures while returning a safe message to the client.",

      practicals: [
        makePractical(
          "db-errors-1",
          "Catch Database Failure",
          "Wrap a database query in try/catch.",
          "",
          `try {
  const users = await User.find();
} catch (error) {
  console.error(error);
}`,
          [{ type: "contains", value: "catch" }]
        ),
        makePractical(
          "db-errors-2",
          "Return Server Error",
          "Return HTTP 500 when a database query fails.",
          "",
          `catch (error) {
  res.status(500).json({
    message: "Database operation failed"
  });
}`,
          [{ type: "contains", value: "500" }]
        ),
        makePractical(
          "db-errors-3",
          "Log Server Error",
          "Log the actual error on the server.",
          "",
          `catch (error) {
  console.error("Database error:", error);
}`,
          [{ type: "contains", value: "console.error" }]
        ),
        makePractical(
          "db-errors-4",
          "Safe Error Response",
          "Do not send the raw database error to the client.",
          "",
          `catch (error) {
  console.error(error);

  return res.status(500).json({
    message: "Something went wrong"
  });
}`,
          [{ type: "contains", value: "Something went wrong" }]
        ),
        makePractical(
          "db-errors-5",
          "Handle Duplicate Data",
          "Return a conflict response for duplicate data.",
          "",
          `if (error.code === 11000) {
  return res.status(409).json({
    message: "Duplicate value"
  });
}`,
          [{ type: "contains", value: "409" }]
        ),
        makePractical(
          "db-errors-6",
          "Handle Async Query",
          "Safely handle an async database query.",
          "",
          `try {
  const user = await User.findById(req.params.id);
  res.json(user);
} catch (error) {
  res.status(500).json({
    message: "Unable to retrieve user"
  });
}`,
          [{ type: "contains", value: "await User.findById" }]
        ),
      ],

      quickChecks: [
        {
          question: "Why catch database errors?",
          answer: "To prevent failures from crashing the API.",
        },
        {
          question: "Should raw database errors be returned?",
          answer: "No.",
        },
        {
          question: "What status commonly represents a server failure?",
          answer: "500.",
        },
      ],
    }),

    makeTopic({
      id: "database-environment-configuration",
      title: "Database Environment Configuration",
      description:
        "Configure database connection strings securely using environment variables.",

      explanation:
        "Database connection strings often contain credentials and environment-specific settings. These values should be stored outside source code.",

      why:
        "Environment variables prevent credentials from being hard-coded and make development, testing, and production configurations easier to manage.",

      how:
        "The application loads variables from the runtime environment and uses the database URL when establishing the connection.",

      syntax:
        `const mongoUri = process.env.MONGO_URI;

await mongoose.connect(mongoUri);`,

      syntaxExplanation:
        "process.env reads environment variables supplied to the Node.js process.",

      examples:
        "MONGO_URI, JWT_SECRET, PORT, and other deployment-specific configuration values.",

      usage:
        "Use environment variables for secrets, connection strings, API keys, and deployment configuration.",

      mistakes:
        "Committing .env files, putting passwords directly into JavaScript, or using undefined environment variables without validation.",

      realWorld:
        "Development and production environments can use different MongoDB connection strings without changing application code.",

      practicals: [
        makePractical(
          "env-1",
          "Read Mongo URI",
          "Read MONGO_URI from the environment.",
          "",
          `const mongoUri = process.env.MONGO_URI;`,
          [{ type: "contains", value: "process.env.MONGO_URI" }]
        ),
        makePractical(
          "env-2",
          "Connect with Mongoose",
          "Connect Mongoose using the environment variable.",
          "",
          `await mongoose.connect(process.env.MONGO_URI);`,
          [{ type: "contains", value: "mongoose.connect" }]
        ),
        makePractical(
          "env-3",
          "Validate Configuration",
          "Throw an error if MONGO_URI is missing.",
          "",
          `if (!process.env.MONGO_URI) {
  throw new Error("MONGO_URI is required");
}`,
          [{ type: "contains", value: "MONGO_URI is required" }]
        ),
        makePractical(
          "env-4",
          "Read Port",
          "Read the application port from the environment.",
          "",
          `const port = process.env.PORT || 5000;`,
          [{ type: "contains", value: "process.env.PORT" }]
        ),
        makePractical(
          "env-5",
          "Protect Environment File",
          "Add .env to .gitignore.",
          "",
          `.env`,
          [{ type: "contains", value: ".env" }]
        ),
        makePractical(
          "env-6",
          "Separate Configuration",
          "Create a configuration object using environment variables.",
          "",
          `const config = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI
};`,
          [{ type: "contains", value: "mongoUri" }]
        ),
      ],

      quickChecks: [
        {
          question: "Where should database credentials be stored?",
          answer: "Environment variables or a secure secret manager.",
        },
        {
          question: "How do you access environment variables in Node.js?",
          answer: "process.env.",
        },
        {
          question: "Should .env normally be committed?",
          answer: "No.",
        },
      ],
    }),
  ],
};

/* =========================================================
   CORE
   ========================================================= */

const core = {
  id: "core",
  name: "Core",
  description:
    "Build practical database and REST API development skills.",

  topics: [
    makeTopic({
      id: "sql-filtering-joins",
      title: "SQL Filtering, Joins & Aggregation",
      description:
        "Query related relational data using WHERE, JOIN, GROUP BY, and aggregate functions.",

      explanation:
        "SQL provides powerful querying features for filtering rows, combining tables, and calculating summaries.",

      why:
        "Real applications often store related information across multiple tables and need reports based on that data.",

      how:
        "The database evaluates conditions and joins matching rows based on related keys.",

      syntax:
        `SELECT users.name, orders.total
FROM users
JOIN orders ON users.id = orders.user_id
WHERE orders.total > 1000;`,

      syntaxExplanation:
        "JOIN combines related rows while WHERE filters the result.",

      examples:
        "INNER JOIN, LEFT JOIN, COUNT(), SUM(), AVG(), GROUP BY, HAVING.",

      usage:
        "Use joins for customers/orders, students/courses, employees/departments, and similar relational data.",

      mistakes:
        "Joining on incorrect fields, forgetting indexes on frequently joined columns, and accidentally creating duplicate rows.",

      realWorld:
        "An e-commerce dashboard can join customers with orders to calculate total purchases.",

      practicals: [
        makePractical(
          "sql-joins-1",
          "Write an INNER JOIN",
          "Join users with orders using user_id.",
          "",
          `SELECT users.name, orders.total
FROM users
INNER JOIN orders
ON users.id = orders.user_id;`,
          [{ type: "contains", value: "INNER JOIN" }]
        ),
        makePractical(
          "sql-joins-2",
          "Filter Orders",
          "Return orders greater than 1000.",
          "",
          `SELECT * FROM orders
WHERE total > 1000;`,
          [{ type: "contains", value: "total > 1000" }]
        ),
        makePractical(
          "sql-joins-3",
          "Count Users",
          "Count all users.",
          "",
          `SELECT COUNT(*) FROM users;`,
          [{ type: "contains", value: "COUNT" }]
        ),
        makePractical(
          "sql-joins-4",
          "Group Orders",
          "Group orders by user_id.",
          "",
          `SELECT user_id, SUM(total)
FROM orders
GROUP BY user_id;`,
          [{ type: "contains", value: "GROUP BY" }]
        ),
        makePractical(
          "sql-joins-5",
          "Calculate Average",
          "Calculate the average order total.",
          "",
          `SELECT AVG(total) FROM orders;`,
          [{ type: "contains", value: "AVG" }]
        ),
        makePractical(
          "sql-joins-6",
          "Use LEFT JOIN",
          "Return all users even when they have no orders.",
          "",
          `SELECT users.name, orders.total
FROM users
LEFT JOIN orders
ON users.id = orders.user_id;`,
          [{ type: "contains", value: "LEFT JOIN" }]
        ),
      ],

      quickChecks: [
        {
          question: "What does JOIN do?",
          answer: "Combines related rows from tables.",
        },
        {
          question: "What does COUNT do?",
          answer: "Counts rows or values.",
        },
        {
          question: "What does GROUP BY do?",
          answer: "Groups rows for aggregation.",
        },
      ],
    }),

    makeTopic({
      id: "mongodb-query-operators",
      title: "MongoDB Query Operators",
      description:
        "Use MongoDB comparison, logical, array, and update operators.",

      explanation:
        "MongoDB provides operators such as $gt, $lt, $in, $or, $and, $set, and $push to query and modify documents.",

      why:
        "Operators allow applications to perform precise searches and updates without retrieving every document.",

      how:
        "MongoDB evaluates operator expressions against document fields and returns matching documents or performs the requested update.",

      syntax:
        `db.products.find({
  price: { $gt: 1000 }
});`,

      syntaxExplanation:
        "$gt means greater than. Other operators provide comparisons, logical conditions, and updates.",

      examples:
        "$gt, $gte, $lt, $lte, $in, $ne, $or, $and, $set, $inc, $push.",

      usage:
        "Use operators for filtering products, searching users, updating counters, and managing arrays.",

      mistakes:
        "Using the wrong operator, confusing query and update syntax, and performing expensive unindexed queries.",

      realWorld:
        "A shopping application can find products below a certain price using comparison operators.",

      practicals: [
        makePractical(
          "mongo-operators-1",
          "Greater Than",
          "Find products costing more than 1000.",
          "",
          `db.products.find({
  price: { $gt: 1000 }
});`,
          [{ type: "contains", value: "$gt" }]
        ),
        makePractical(
          "mongo-operators-2",
          "Less Than",
          "Find products costing less than 500.",
          "",
          `db.products.find({
  price: { $lt: 500 }
});`,
          [{ type: "contains", value: "$lt" }]
        ),
        makePractical(
          "mongo-operators-3",
          "Use $in",
          "Find users whose role is user or admin.",
          "",
          `db.users.find({
  role: { $in: ["user", "admin"] }
});`,
          [{ type: "contains", value: "$in" }]
        ),
        makePractical(
          "mongo-operators-4",
          "Use $or",
          "Find users from Hyderabad or Bengaluru.",
          "",
          `db.users.find({
  $or: [
    { city: "Hyderabad" },
    { city: "Bengaluru" }
  ]
});`,
          [{ type: "contains", value: "$or" }]
        ),
        makePractical(
          "mongo-operators-5",
          "Increment Value",
          "Increase a user's points by 10.",
          "",
          `db.users.updateOne(
  { name: "Rahul" },
  { $inc: { points: 10 } }
);`,
          [{ type: "contains", value: "$inc" }]
        ),
        makePractical(
          "mongo-operators-6",
          "Update a Field",
          "Change a user's role to admin.",
          "",
          `db.users.updateOne(
  { name: "Rahul" },
  { $set: { role: "admin" } }
);`,
          [{ type: "contains", value: "$set" }]
        ),
      ],

      quickChecks: [
        {
          question: "What does $gt mean?",
          answer: "Greater than.",
        },
        {
          question: "What does $in do?",
          answer: "Matches values contained in an array.",
        },
        {
          question: "What does $set do?",
          answer: "Sets or changes a field.",
        },
      ],
    }),

    makeTopic({
      id: "relationships-data-modeling",
      title: "Relationships & Data Modeling",
      description:
        "Design relationships between users, products, orders, and other entities.",

      explanation:
        "Data modeling defines how application entities are represented and connected. Common relationships include one-to-one, one-to-many, and many-to-many.",

      why:
        "Good data models reduce duplication and make application queries predictable and maintainable.",

      how:
        "Relationships can be represented using foreign keys in relational databases or references and embedded documents in MongoDB.",

      syntax:
        `{
  userId: ObjectId("...")
}`,

      syntaxExplanation:
        "A reference stores the identifier of a related document rather than duplicating the entire related document.",

      examples:
        "User → Profile, User → Orders, Students ↔ Courses, Products → Categories.",

      usage:
        "Use relationships whenever multiple entities need to reference or share related information.",

      mistakes:
        "Duplicating large amounts of data, creating unclear ownership, and choosing embedding or referencing without considering query patterns.",

      realWorld:
        "An internship platform can connect a user to multiple internship applications and learning progress records.",

      practicals: [
        makePractical(
          "relationships-1",
          "Create User Reference",
          "Create an order containing a userId reference.",
          "",
          `const order = {
  userId: "USER_ID",
  total: 2500
};`,
          [{ type: "contains", value: "userId" }]
        ),
        makePractical(
          "relationships-2",
          "Create One-to-Many Data",
          "Represent a user with multiple projects.",
          "",
          `const user = {
  name: "Rahul",
  projects: [
    { name: "DevFolio-AI" },
    { name: "QCA Converter" }
  ]
};`,
          [{ type: "contains", value: "projects" }]
        ),
        makePractical(
          "relationships-3",
          "Reference Category",
          "Store a categoryId on a product.",
          "",
          `const product = {
  name: "Laptop",
  categoryId: "CATEGORY_ID"
};`,
          [{ type: "contains", value: "categoryId" }]
        ),
        makePractical(
          "relationships-4",
          "Mongoose Reference",
          "Create a schema reference to User.",
          "",
          `user: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User"
}`,
          [{ type: "contains", value: 'ref: "User"' }]
        ),
        makePractical(
          "relationships-5",
          "Populate Reference",
          "Populate the user reference in a query.",
          "",
          `const orders = await Order.find()
  .populate("user");`,
          [{ type: "contains", value: "populate" }]
        ),
        makePractical(
          "relationships-6",
          "Model a Portfolio",
          "Create a portfolio containing multiple projects.",
          "",
          `const portfolio = {
  userId: "USER_ID",
  projects: [
    {
      title: "DevFolio-AI",
      description: "AI career platform"
    }
  ]
};`,
          [{ type: "contains", value: "DevFolio-AI" }]
        ),
      ],

      quickChecks: [
        {
          question: "Name three common relationship types.",
          answer: "One-to-one, one-to-many, many-to-many.",
        },
        {
          question: "What does a reference store?",
          answer: "The identifier of related data.",
        },
        {
          question: "What does Mongoose populate do?",
          answer: "Retrieves referenced documents.",
        },
      ],
    }),

    makeTopic({
      id: "pagination-filtering-sorting",
      title: "Pagination, Filtering & Sorting",
      description:
        "Build scalable list endpoints using pagination, filters, and sorting.",

      explanation:
        "Large datasets should not normally be returned in one response. Pagination limits results while filtering and sorting help users find relevant records.",

      why:
        "Returning thousands of records can waste memory, bandwidth, and database resources.",

      how:
        "The API accepts parameters such as page, limit, sort, and filter values and converts them into database query options.",

      syntax:
        `const page = Number(req.query.page) || 1;
const limit = Number(req.query.limit) || 10;
const skip = (page - 1) * limit;`,

      syntaxExplanation:
        "skip determines how many records are ignored and limit determines the maximum number returned.",

      examples:
        "GET /api/products?page=2&limit=10&sort=price",

      usage:
        "Use pagination for product lists, users, resumes, jobs, internship records, and dashboards.",

      mistakes:
        "Allowing unlimited page sizes, accepting unsafe sort fields, and forgetting to return pagination metadata.",

      realWorld:
        "A jobs platform can display 20 jobs per page and allow users to filter by location and role.",

      practicals: [
        makePractical(
          "pagination-1",
          "Read Page Number",
          "Read page from query parameters.",
          "",
          `const page = Number(req.query.page) || 1;`,
          [{ type: "contains", value: "req.query.page" }]
        ),
        makePractical(
          "pagination-2",
          "Read Limit",
          "Read the result limit.",
          "",
          `const limit = Number(req.query.limit) || 10;`,
          [{ type: "contains", value: "req.query.limit" }]
        ),
        makePractical(
          "pagination-3",
          "Calculate Skip",
          "Calculate the MongoDB skip value.",
          "",
          `const skip = (page - 1) * limit;`,
          [{ type: "contains", value: "skip" }]
        ),
        makePractical(
          "pagination-4",
          "Use MongoDB Pagination",
          "Apply skip and limit.",
          "",
          `const users = await User.find()
  .skip(skip)
  .limit(limit);`,
          [{ type: "contains", value: ".limit(limit)" }]
        ),
        makePractical(
          "pagination-5",
          "Filter by Role",
          "Filter users by role.",
          "",
          `const filter = {};

if (req.query.role) {
  filter.role = req.query.role;
}

const users = await User.find(filter);`,
          [{ type: "contains", value: "filter.role" }]
        ),
        makePractical(
          "pagination-6",
          "Sort Results",
          "Sort products by price.",
          "",
          `const products = await Product.find()
  .sort({ price: 1 });`,
          [{ type: "contains", value: ".sort" }]
        ),
      ],

      quickChecks: [
        {
          question: "Why paginate?",
          answer: "To avoid returning too much data at once.",
        },
        {
          question: "What does limit control?",
          answer: "Maximum records returned.",
        },
        {
          question: "What does skip control?",
          answer: "Records skipped before returning results.",
        },
      ],
    }),

    makeTopic({
      id: "rest-api-architecture",
      title: "REST API Architecture",
      description:
        "Design clean resource-oriented APIs with routes, controllers, services, and models.",

      explanation:
        "REST is an architectural style commonly used to build HTTP APIs around resources.",

      why:
        "A consistent API architecture makes backend systems easier to understand, test, maintain, and extend.",

      how:
        "Routes map HTTP requests to controllers. Controllers coordinate validation and business logic, while models or services handle data access.",

      syntax:
        `router.get("/users", userController.getUsers);
router.post("/users", userController.createUser);`,

      syntaxExplanation:
        "The route identifies the HTTP operation and delegates the actual work to a controller function.",

      examples:
        "GET /users, POST /users, GET /users/:id, PATCH /users/:id, DELETE /users/:id.",

      usage:
        "Use resource-based routes for maintainable REST APIs.",

      mistakes:
        "Putting all application logic directly inside routes, inconsistent URL naming, and using HTTP methods incorrectly.",

      realWorld:
        "DevFolio-AI can expose /api/resumes, /api/portfolios, and /api/users resources.",

      practicals: [
        makePractical(
          "rest-architecture-1",
          "Create Resource Route",
          "Create a users route.",
          "",
          `router.get("/users", userController.getUsers);`,
          [{ type: "contains", value: "/users" }]
        ),
        makePractical(
          "rest-architecture-2",
          "Create Controller",
          "Create a controller function.",
          "",
          `const getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};`,
          [{ type: "contains", value: "getUsers" }]
        ),
        makePractical(
          "rest-architecture-3",
          "Create Resource",
          "Create a POST controller.",
          "",
          `const createUser = async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
};`,
          [{ type: "contains", value: "User.create" }]
        ),
        makePractical(
          "rest-architecture-4",
          "Use Resource ID",
          "Create a route for one user.",
          "",
          `router.get("/users/:id", userController.getUser);`,
          [{ type: "contains", value: ":id" }]
        ),
        makePractical(
          "rest-architecture-5",
          "Delete Resource",
          "Create a delete endpoint.",
          "",
          `router.delete("/users/:id", userController.deleteUser);`,
          [{ type: "contains", value: "router.delete" }]
        ),
        makePractical(
          "rest-architecture-6",
          "Separate Router",
          "Export an Express router.",
          "",
          `const router = express.Router();

export default router;`,
          [{ type: "contains", value: "express.Router" }]
        ),
      ],

      quickChecks: [
        {
          question: "What is a resource?",
          answer: "An entity exposed by an API.",
        },
        {
          question: "What does a controller do?",
          answer: "Handles a request and coordinates application logic.",
        },
        {
          question: "Which method normally retrieves data?",
          answer: "GET.",
        },
      ],
    }),

    makeTopic({
      id: "api-status-codes",
      title: "HTTP Status Codes & API Responses",
      description:
        "Return meaningful HTTP status codes and consistent JSON responses.",

      explanation:
        "HTTP status codes communicate the result of an API request to clients.",

      why:
        "Correct status codes make APIs predictable for frontend applications, mobile apps, and other consumers.",

      how:
        "Express sends a status code together with headers and a response body.",

      syntax:
        `res.status(200).json({
  message: "Success"
});`,

      syntaxExplanation:
        "status() sets the HTTP status code and json() sends a JSON response body.",

      examples:
        "200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict, 500 Internal Server Error.",

      usage:
        "Use status codes consistently across every API endpoint.",

      mistakes:
        "Returning 200 for every situation, confusing 401 and 403, and exposing internal error information.",

      realWorld:
        "Frontend applications use status codes to decide whether to show success messages, validation errors, or authentication prompts.",

      practicals: [
        makePractical(
          "status-1",
          "Return 200",
          "Return a successful response.",
          "",
          `res.status(200).json({
  message: "Success"
});`,
          [{ type: "contains", value: "200" }]
        ),
        makePractical(
          "status-2",
          "Return 201",
          "Return a resource-created response.",
          "",
          `res.status(201).json({
  message: "Created"
});`,
          [{ type: "contains", value: "201" }]
        ),
        makePractical(
          "status-3",
          "Return 400",
          "Return a validation error.",
          "",
          `res.status(400).json({
  message: "Invalid request"
});`,
          [{ type: "contains", value: "400" }]
        ),
        makePractical(
          "status-4",
          "Return 404",
          "Return not found.",
          "",
          `res.status(404).json({
  message: "User not found"
});`,
          [{ type: "contains", value: "404" }]
        ),
        makePractical(
          "status-5",
          "Return 409",
          "Return conflict.",
          "",
          `res.status(409).json({
  message: "Email already exists"
});`,
          [{ type: "contains", value: "409" }]
        ),
        makePractical(
          "status-6",
          "Return 500",
          "Return a server error.",
          "",
          `res.status(500).json({
  message: "Internal server error"
});`,
          [{ type: "contains", value: "500" }]
        ),
      ],

      quickChecks: [
        {
          question: "What does 201 mean?",
          answer: "A resource was created.",
        },
        {
          question: "What does 404 mean?",
          answer: "The requested resource was not found.",
        },
        {
          question: "What does 500 indicate?",
          answer: "A server-side failure.",
        },
      ],
    }),

    makeTopic({
      id: "api-request-response-design",
      title: "API Request & Response Design",
      description:
        "Design predictable request bodies, parameters, query strings, and JSON responses.",

      explanation:
        "API design defines how clients send information and how servers return information.",

      why:
        "Consistent request and response structures reduce frontend-backend integration problems.",

      how:
        "Express exposes values through req.body, req.params, req.query, and headers. The server returns structured JSON through res.json().",

      syntax:
        `const { name, email } = req.body;
const { id } = req.params;
const { page } = req.query;`,

      syntaxExplanation:
        "body contains submitted JSON data, params contains URL parameters, and query contains URL query parameters.",

      examples:
        "POST body for user creation, /users/:id for resource identification, and ?page=2 for pagination.",

      usage:
        "Use each request location for its intended purpose and keep response structures consistent.",

      mistakes:
        "Mixing path parameters and request bodies unnecessarily, returning inconsistent field names, and accepting unexpected fields.",

      realWorld:
        "A React frontend can send resume data as JSON and receive the saved resume as a structured response.",

      practicals: [
        makePractical(
          "request-response-1",
          "Read Request Body",
          "Read name from req.body.",
          "",
          `const { name } = req.body;`,
          [{ type: "contains", value: "req.body" }]
        ),
        makePractical(
          "request-response-2",
          "Read URL Parameter",
          "Read a user id.",
          "",
          `const { id } = req.params;`,
          [{ type: "contains", value: "req.params" }]
        ),
        makePractical(
          "request-response-3",
          "Read Query Parameter",
          "Read page from the query string.",
          "",
          `const { page } = req.query;`,
          [{ type: "contains", value: "req.query" }]
        ),
        makePractical(
          "request-response-4",
          "Return JSON",
          "Return a JSON response.",
          "",
          `res.json({
  message: "Success"
});`,
          [{ type: "contains", value: "res.json" }]
        ),
        makePractical(
          "request-response-5",
          "Return Created User",
          "Return the created user.",
          "",
          `res.status(201).json({
  user
});`,
          [{ type: "contains", value: "user" }]
        ),
        makePractical(
          "request-response-6",
          "Consistent Error",
          "Return a structured error response.",
          "",
          `res.status(400).json({
  success: false,
  message: "Invalid request"
});`,
          [{ type: "contains", value: "success: false" }]
        ),
      ],

      quickChecks: [
        {
          question: "Where is JSON request data commonly found?",
          answer: "req.body.",
        },
        {
          question: "Where is /users/:id stored?",
          answer: "req.params.",
        },
        {
          question: "Where are ?page=2 values stored?",
          answer: "req.query.",
        },
      ],
    }),
  ],
};

/* =========================================================
   INTERMEDIATE
   ========================================================= */

const intermediate = {
  id: "intermediate",
  name: "Intermediate",
  description:
    "Apply database and REST API concepts to realistic backend workflows.",

  topics: [
    makeTopic({
      id: "transactions",
      title: "Database Transactions",
      description:
        "Understand transactions and atomic operations in relational databases.",

      explanation:
        "A transaction groups multiple database operations into one logical unit. Either all required operations succeed or the transaction can be rolled back.",

      why:
        "Transactions protect data consistency when several related changes must happen together.",

      how:
        "A transaction starts, executes operations, and commits when successful. If an operation fails, the transaction can roll back.",

      syntax:
        "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;",

      syntaxExplanation:
        "BEGIN starts a transaction and COMMIT permanently applies the operations. ROLLBACK reverses uncommitted changes.",

      examples:
        "Bank transfers, inventory updates, order creation, and payment records.",

      usage:
        "Use transactions when several changes must remain consistent with one another.",

      mistakes:
        "Keeping transactions open too long, forgetting rollback handling, and performing unrelated work inside a transaction.",

      realWorld:
        "A payment system may update an order and payment record together.",

      practicals: [
        makePractical(
          "transactions-1",
          "Start Transaction",
          "Write a SQL transaction start.",
          "",
          `BEGIN;`,
          [{ type: "contains", value: "BEGIN" }]
        ),
        makePractical(
          "transactions-2",
          "Commit Transaction",
          "Commit a transaction.",
          "",
          `COMMIT;`,
          [{ type: "contains", value: "COMMIT" }]
        ),
        makePractical(
          "transactions-3",
          "Rollback Transaction",
          "Rollback a failed transaction.",
          "",
          `ROLLBACK;`,
          [{ type: "contains", value: "ROLLBACK" }]
        ),
        makePractical(
          "transactions-4",
          "Transfer Funds",
          "Write two balance updates inside a transaction.",
          "",
          `BEGIN;

UPDATE accounts
SET balance = balance - 100
WHERE id = 1;

UPDATE accounts
SET balance = balance + 100
WHERE id = 2;

COMMIT;`,
          [{ type: "contains", value: "COMMIT" }]
        ),
        makePractical(
          "transactions-5",
          "Explain Atomicity",
          "Add a comment explaining why both updates belong together.",
          "",
          `// Both balance updates must succeed together.
BEGIN;`,
          [{ type: "contains", value: "must succeed together" }]
        ),
        makePractical(
          "transactions-6",
          "Transaction Error Handling",
          "Show rollback in a catch block.",
          "",
          `try {
  await performTransaction();
} catch (error) {
  await rollback();
  throw error;
}`,
          [{ type: "contains", value: "rollback" }]
        ),
      ],

      quickChecks: [
        {
          question: "Why use transactions?",
          answer: "To keep related operations consistent.",
        },
        {
          question: "What does COMMIT do?",
          answer: "Permanently applies transaction changes.",
        },
        {
          question: "What does ROLLBACK do?",
          answer: "Reverses uncommitted changes.",
        },
      ],
    }),

    makeTopic({
      id: "database-indexing",
      title: "Database Indexing",
      description:
        "Understand indexes and how they improve query performance.",

      explanation:
        "A database index is a data structure that helps the database locate records more efficiently.",

      why:
        "Indexes can significantly improve read performance for frequently queried fields.",

      how:
        "The database maintains an additional structure for indexed fields and uses it to locate matching records without scanning every row or document.",

      syntax:
        "CREATE INDEX idx_users_email ON users(email);\nMongoDB: db.users.createIndex({ email: 1 })",

      syntaxExplanation:
        "The index stores searchable information for a field. The exact index implementation depends on the database engine.",

      examples:
        "Email indexes, product category indexes, createdAt indexes, and compound indexes.",

      usage:
        "Index fields frequently used for filtering, sorting, joining, or uniqueness constraints.",

      mistakes:
        "Creating indexes on every field, ignoring write overhead, and indexing fields that are rarely queried.",

      realWorld:
        "A user login query frequently searches by email, making email a strong candidate for an index.",

      practicals: [
        makePractical(
          "indexing-1",
          "Create SQL Index",
          "Create an index on email.",
          "",
          `CREATE INDEX idx_users_email
ON users(email);`,
          [{ type: "contains", value: "CREATE INDEX" }]
        ),
        makePractical(
          "indexing-2",
          "Create MongoDB Index",
          "Create an ascending email index.",
          "",
          `db.users.createIndex({
  email: 1
});`,
          [{ type: "contains", value: "createIndex" }]
        ),
        makePractical(
          "indexing-3",
          "Unique Index",
          "Create a unique MongoDB email index.",
          "",
          `db.users.createIndex(
  { email: 1 },
  { unique: true }
);`,
          [{ type: "contains", value: "unique: true" }]
        ),
        makePractical(
          "indexing-4",
          "Compound Index",
          "Create an index on role and createdAt.",
          "",
          `db.users.createIndex({
  role: 1,
  createdAt: -1
});`,
          [{ type: "contains", value: "createdAt" }]
        ),
        makePractical(
          "indexing-5",
          "Choose an Index",
          "Document why email should be indexed for login.",
          "",
          `// Email is frequently queried during login,
 // so an index can improve lookup performance.`,
          [{ type: "contains", value: "frequently queried" }]
        ),
        makePractical(
          "indexing-6",
          "Avoid Excessive Indexes",
          "Add a comment explaining index tradeoffs.",
          "",
          `// Indexes improve reads but add storage and write overhead.`,
          [{ type: "contains", value: "write overhead" }]
        ),
      ],

      quickChecks: [
        {
          question: "What is an index?",
          answer: "A structure that helps locate records efficiently.",
        },
        {
          question: "Do indexes always improve performance?",
          answer: "No. They also add storage and write overhead.",
        },
        {
          question: "What is a common login index?",
          answer: "Email.",
        },
      ],
    }),

    makeTopic({
      id: "mongoose-populate",
      title: "Mongoose Populate & References",
      description:
        "Retrieve referenced MongoDB documents using Mongoose populate.",

      explanation:
        "Mongoose populate replaces referenced document IDs with the related documents when querying.",

      why:
        "Populate makes it easier to work with related data without manually performing multiple queries.",

      how:
        "A schema defines a reference using ObjectId and ref. A query then calls populate() with the reference field.",

      syntax:
        `const orders = await Order.find()
  .populate("user");`,

      syntaxExplanation:
        "populate('user') tells Mongoose to retrieve the referenced User document.",

      examples:
        "Orders → users, posts → authors, portfolios → owners, internship applications → students.",

      usage:
        "Use populate when related data is required together and the query pattern is appropriate.",

      mistakes:
        "Populating large nested structures unnecessarily and retrieving sensitive fields from referenced documents.",

      realWorld:
        "An order API can return order details together with the associated customer's basic profile.",

      practicals: [
        makePractical(
          "populate-1",
          "Define Reference",
          "Create a user reference.",
          "",
          `user: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User"
}`,
          [{ type: "contains", value: "ref: \"User\"" }]
        ),
        makePractical(
          "populate-2",
          "Populate User",
          "Populate the user field.",
          "",
          `const orders = await Order.find()
  .populate("user");`,
          [{ type: "contains", value: "populate" }]
        ),
        makePractical(
          "populate-3",
          "Select Populated Fields",
          "Populate only name and email.",
          "",
          `const orders = await Order.find()
  .populate("user", "name email");`,
          [{ type: "contains", value: "name email" }]
        ),
        makePractical(
          "populate-4",
          "Populate Author",
          "Populate a post's author.",
          "",
          `const posts = await Post.find()
  .populate("author");`,
          [{ type: "contains", value: 'populate("author")' }]
        ),
        makePractical(
          "populate-5",
          "Populate Portfolio Owner",
          "Populate portfolio owner information.",
          "",
          `const portfolio = await Portfolio.findOne()
  .populate("user", "name email");`,
          [{ type: "contains", value: "Portfolio.findOne" }]
        ),
        makePractical(
          "populate-6",
          "Avoid Sensitive Fields",
          "Populate only safe public fields.",
          "",
          `const user = await User.findById(id)
  .select("name email");`,
          [{ type: "contains", value: ".select" }]
        ),
      ],

      quickChecks: [
        {
          question: "What does populate do?",
          answer: "Retrieves referenced documents.",
        },
        {
          question: "Which Mongoose type commonly stores references?",
          answer: "ObjectId.",
        },
        {
          question: "Why select fields?",
          answer: "To limit returned data and avoid exposing unnecessary fields.",
        },
      ],
    }),

    makeTopic({
      id: "api-auth-database-integration",
      title: "Authenticated Database APIs",
      description:
        "Connect authenticated users with database resources.",

      explanation:
        "Authenticated APIs often use the identity established by middleware to determine which database records a user can access.",

      why:
        "Users should normally be able to access only resources they own or are authorized to manage.",

      how:
        "Authentication middleware verifies a token and places user information on req.user. Controllers use that identity when querying the database.",

      syntax:
        `const resumes = await Resume.find({
  user: req.user.id
});`,

      syntaxExplanation:
        "Filtering by the authenticated user's identifier ensures the API returns only that user's resources.",

      examples:
        "User resumes, private portfolios, internship progress, saved jobs, and account settings.",

      usage:
        "Use authenticated database queries for private resources.",

      mistakes:
        "Querying by client-supplied userId without verification and forgetting authorization checks.",

      realWorld:
        "A resume dashboard should retrieve resumes belonging to the logged-in account rather than every resume in the database.",

      practicals: [
        makePractical(
          "auth-db-1",
          "Filter by Authenticated User",
          "Find resumes belonging to req.user.id.",
          "",
          `const resumes = await Resume.find({
  user: req.user.id
});`,
          [{ type: "contains", value: "req.user.id" }]
        ),
        makePractical(
          "auth-db-2",
          "Create Owned Resource",
          "Store the authenticated user's id on a new resume.",
          "",
          `const resume = await Resume.create({
  user: req.user.id,
  title: "My Resume"
});`,
          [{ type: "contains", value: "user: req.user.id" }]
        ),
        makePractical(
          "auth-db-3",
          "Find Owned Resource",
          "Find one resume belonging to the current user.",
          "",
          `const resume = await Resume.findOne({
  _id: req.params.id,
  user: req.user.id
});`,
          [{ type: "contains", value: "user: req.user.id" }]
        ),
        makePractical(
          "auth-db-4",
          "Reject Missing Resource",
          "Return 404 if a private resource does not belong to the user.",
          "",
          `if (!resume) {
  return res.status(404).json({
    message: "Resume not found"
  });
}`,
          [{ type: "contains", value: "Resume not found" }]
        ),
        makePractical(
          "auth-db-5",
          "Update Owned Resource",
          "Update only a resume owned by the current user.",
          "",
          `const resume = await Resume.findOneAndUpdate(
  {
    _id: req.params.id,
    user: req.user.id
  },
  req.body,
  { new: true }
);`,
          [{ type: "contains", value: "findOneAndUpdate" }]
        ),
        makePractical(
          "auth-db-6",
          "Delete Owned Resource",
          "Delete only a user's own resume.",
          "",
          `await Resume.findOneAndDelete({
  _id: req.params.id,
  user: req.user.id
});`,
          [{ type: "contains", value: "findOneAndDelete" }]
        ),
      ],

      quickChecks: [
        {
          question: "Where can authentication middleware store identity?",
          answer: "req.user.",
        },
        {
          question: "Why filter resources by req.user.id?",
          answer: "To enforce ownership.",
        },
        {
          question: "What should happen when an owned resource is absent?",
          answer: "Usually return 404.",
        },
      ],
    }),

    makeTopic({
      id: "api-validation-middleware",
      title: "API Validation Middleware",
      description:
        "Create reusable middleware for validating incoming API data.",

      explanation:
        "Validation middleware checks incoming requests before controller logic runs.",

      why:
        "Reusable validation keeps controllers smaller and makes API rules consistent.",

      how:
        "Express executes middleware before the final route handler. Middleware either calls next() or returns an error response.",

      syntax:
        `const validateUser = (req, res, next) => {
  if (!req.body.email) {
    return res.status(400).json({
      message: "Email is required"
    });
  }

  next();
};`,

      syntaxExplanation:
        "next() passes control to the next middleware or route handler.",

      examples:
        "Email validation, password validation, pagination validation, role validation, and request schema validation.",

      usage:
        "Use middleware for validation rules shared by multiple routes.",

      mistakes:
        "Forgetting return before sending an error, forgetting next(), and mixing unrelated business logic into validation middleware.",

      realWorld:
        "Registration and profile endpoints can reuse the same email validation middleware.",

      practicals: [
        makePractical(
          "validation-middleware-1",
          "Create Middleware",
          "Create a validation middleware function.",
          "",
          `const validateUser = (req, res, next) => {
  next();
};`,
          [{ type: "contains", value: "next()" }]
        ),
        makePractical(
          "validation-middleware-2",
          "Validate Email",
          "Reject requests without an email.",
          "",
          `if (!req.body.email) {
  return res.status(400).json({
    message: "Email is required"
  });
}`,
          [{ type: "contains", value: "req.body.email" }]
        ),
        makePractical(
          "validation-middleware-3",
          "Continue Request",
          "Call next after successful validation.",
          "",
          `next();`,
          [{ type: "contains", value: "next()" }]
        ),
        makePractical(
          "validation-middleware-4",
          "Attach Validated Data",
          "Normalize an email before passing it on.",
          "",
          `req.body.email = req.body.email.trim().toLowerCase();
next();`,
          [{ type: "contains", value: "toLowerCase" }]
        ),
        makePractical(
          "validation-middleware-5",
          "Apply Middleware",
          "Apply validation to a POST route.",
          "",
          `router.post("/users", validateUser, createUser);`,
          [{ type: "contains", value: "validateUser" }]
        ),
        makePractical(
          "validation-middleware-6",
          "Validate Password",
          "Require a password of at least eight characters.",
          "",
          `if (!req.body.password || req.body.password.length < 8) {
  return res.status(400).json({
    message: "Password must contain at least 8 characters"
  });
}`,
          [{ type: "contains", value: "length < 8" }]
        ),
      ],

      quickChecks: [
        {
          question: "What does next() do?",
          answer: "Passes control to the next middleware or handler.",
        },
        {
          question: "Why use validation middleware?",
          answer: "To reuse request validation logic.",
        },
        {
          question: "Should middleware continue after sending an error?",
          answer: "No.",
        },
      ],
    }),

    makeTopic({
      id: "api-rate-limiting",
      title: "API Rate Limiting",
      description:
        "Protect APIs from excessive requests using rate-limiting concepts.",

      explanation:
        "Rate limiting restricts how many requests a client can make during a period of time.",

      why:
        "It reduces abuse, protects server resources, and helps maintain availability.",

      how:
        "A limiter tracks requests using an identifier such as an IP address or account and rejects requests after the configured threshold.",

      syntax:
        `const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});`,

      syntaxExplanation:
        "windowMs defines the tracking period and max defines the allowed number of requests.",

      examples:
        "Login limits, public API limits, password reset limits, and AI generation limits.",

      usage:
        "Apply stricter limits to sensitive endpoints such as login and password reset.",

      mistakes:
        "Using the same limit for every endpoint and forgetting that proxies can affect IP-based identification.",

      realWorld:
        "DevFolio-AI can rate-limit expensive AI-generation or authentication endpoints.",

      practicals: [
        makePractical(
          "rate-limit-1",
          "Create Limiter",
          "Create a basic rate limiter.",
          "",
          `const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});`,
          [{ type: "contains", value: "rateLimit" }]
        ),
        makePractical(
          "rate-limit-2",
          "Apply Limiter",
          "Apply the limiter to an Express app.",
          "",
          `app.use(limiter);`,
          [{ type: "contains", value: "app.use" }]
        ),
        makePractical(
          "rate-limit-3",
          "Limit Login",
          "Apply a limiter to a login route.",
          "",
          `router.post("/login", loginLimiter, login);`,
          [{ type: "contains", value: "loginLimiter" }]
        ),
        makePractical(
          "rate-limit-4",
          "Configure Window",
          "Set a one-minute rate-limit window.",
          "",
          `const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20
});`,
          [{ type: "contains", value: "60 * 1000" }]
        ),
        makePractical(
          "rate-limit-5",
          "Configure Maximum",
          "Allow 50 requests per window.",
          "",
          `const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 50
});`,
          [{ type: "contains", value: "max: 50" }]
        ),
        makePractical(
          "rate-limit-6",
          "Document Rate Limiting",
          "Add a comment explaining why rate limiting matters.",
          "",
          `// Rate limiting protects expensive API endpoints from abuse.`,
          [{ type: "contains", value: "protects" }]
        ),
      ],

      quickChecks: [
        {
          question: "What does rate limiting control?",
          answer: "Request frequency.",
        },
        {
          question: "Why protect login endpoints?",
          answer: "To reduce abuse and brute-force attempts.",
        },
        {
          question: "What does max represent?",
          answer: "Maximum allowed requests in the window.",
        },
      ],
    }),

    makeTopic({
      id: "database-backups-migrations",
      title: "Database Backups & Migrations",
      description:
        "Understand backup strategies and controlled database schema changes.",

      explanation:
        "Backups create recoverable copies of data. Migrations provide controlled, repeatable changes to database structures.",

      why:
        "Production data can be lost or changed incorrectly. Backups and migrations reduce operational risk.",

      how:
        "Backups capture database state while migration tools record and apply changes in a predictable sequence.",

      syntax:
        "Migration example:\n001-create-users\n002-add-role-to-users\n003-create-resumes",

      syntaxExplanation:
        "Each migration represents a controlled database change that can be applied in sequence.",

      examples:
        "Schema changes, new indexes, new columns, renamed fields, and data transformations.",

      usage:
        "Use automated backups and migration workflows for production applications.",

      mistakes:
        "Treating backups as a substitute for testing, making undocumented production changes, and failing to test restoration.",

      realWorld:
        "A SaaS platform should be able to restore its database and reproduce schema changes reliably.",

      practicals: [
        makePractical(
          "backup-1",
          "Create Backup Plan",
          "Write a simple backup schedule comment.",
          "",
          `// Production database backup: daily
// Retention: keep multiple recovery points`,
          [{ type: "contains", value: "backup" }]
        ),
        makePractical(
          "backup-2",
          "Name a Migration",
          "Create a migration name for adding a resume table.",
          "",
          `003-create-resumes`,
          [{ type: "contains", value: "create-resumes" }]
        ),
        makePractical(
          "backup-3",
          "Add a Column",
          "Write SQL to add a role column.",
          "",
          `ALTER TABLE users
ADD COLUMN role VARCHAR(50);`,
          [{ type: "contains", value: "ALTER TABLE" }]
        ),
        makePractical(
          "backup-4",
          "Create Index Migration",
          "Create an index as a migration step.",
          "",
          `CREATE INDEX idx_users_email
ON users(email);`,
          [{ type: "contains", value: "CREATE INDEX" }]
        ),
        makePractical(
          "backup-5",
          "Document Restore Test",
          "Add a restore testing reminder.",
          "",
          `// Test database restoration regularly.
`,
          [{ type: "contains", value: "restoration" }]
        ),
        makePractical(
          "backup-6",
          "Migration Ordering",
          "List three migration steps in order.",
          "",
          `001-create-users
002-add-user-role
003-create-resumes`,
          [{ type: "contains", value: "003-create-resumes" }]
        ),
      ],

      quickChecks: [
        {
          question: "Why create backups?",
          answer: "To recover data after loss or corruption.",
        },
        {
          question: "What is a migration?",
          answer: "A controlled database change.",
        },
        {
          question: "Should restores be tested?",
          answer: "Yes.",
        },
      ],
    }),
  ],
};

/* =========================================================
   ADVANCED
   ========================================================= */

const advanced = {
  id: "advanced",
  name: "Advanced",
  description:
    "Handle performance, security, architecture, reliability, and production database concerns.",

  topics: [
    makeTopic({
      id: "query-optimization",
      title: "Query Optimization",
      description:
        "Identify inefficient database queries and improve their performance.",

      explanation:
        "Query optimization involves understanding how databases execute queries and reducing unnecessary work.",

      why:
        "Poor queries can become major bottlenecks as application data grows.",

      how:
        "Developers analyze query plans, indexes, filtering, joins, projections, and result sizes to improve execution.",

      syntax:
        "EXPLAIN SELECT * FROM users WHERE email = 'rahul@example.com';",

      syntaxExplanation:
        "EXPLAIN shows information about how a relational database plans to execute a query.",

      examples:
        "Indexes, projections, query plans, avoiding N+1 queries, and reducing unnecessary documents.",

      usage:
        "Optimize queries after identifying actual performance problems.",

      mistakes:
        "Adding indexes blindly, optimizing without measurements, and returning unnecessary fields.",

      realWorld:
        "A dashboard query returning thousands of records may need filtering, pagination, and indexes.",

      practicals: [
        makePractical(
          "optimization-1",
          "Use EXPLAIN",
          "Analyze a SQL query.",
          "",
          `EXPLAIN SELECT *
FROM users
WHERE email = 'rahul@example.com';`,
          [{ type: "contains", value: "EXPLAIN" }]
        ),
        makePractical(
          "optimization-2",
          "Select Required Fields",
          "Select only name and email.",
          "",
          `SELECT name, email
FROM users;`,
          [{ type: "contains", value: "name, email" }]
        ),
        makePractical(
          "optimization-3",
          "Limit Results",
          "Limit a query to 20 rows.",
          "",
          `SELECT *
FROM users
LIMIT 20;`,
          [{ type: "contains", value: "LIMIT 20" }]
        ),
        makePractical(
          "optimization-4",
          "Add Index",
          "Index a frequently searched email field.",
          "",
          `CREATE INDEX idx_users_email
ON users(email);`,
          [{ type: "contains", value: "idx_users_email" }]
        ),
        makePractical(
          "optimization-5",
          "Mongo Projection",
          "Return only name and email.",
          "",
          `db.users.find(
  {},
  { name: 1, email: 1 }
);`,
          [{ type: "contains", value: "name: 1" }]
        ),
        makePractical(
          "optimization-6",
          "Pagination",
          "Limit a MongoDB query to 20 results.",
          "",
          `db.users.find()
  .skip(0)
  .limit(20);`,
          [{ type: "contains", value: "limit(20)" }]
        ),
      ],

      quickChecks: [
        {
          question: "Why optimize queries?",
          answer: "To reduce database work and response time.",
        },
        {
          question: "What does EXPLAIN help with?",
          answer: "Understanding query execution plans.",
        },
        {
          question: "Should every field be indexed?",
          answer: "No.",
        },
      ],
    }),

    makeTopic({
      id: "database-security",
      title: "Database Security",
      description:
        "Protect databases and APIs from unauthorized access and unsafe input.",

      explanation:
        "Database security includes authentication, authorization, encryption, validation, least privilege, and safe query practices.",

      why:
        "A compromised database can expose user information and critical business data.",

      how:
        "Security is applied at multiple layers: application validation, database permissions, encrypted connections, secret management, and access controls.",

      syntax:
        "Use parameterized queries instead of building SQL strings from user input.",

      syntaxExplanation:
        "Parameterized queries separate SQL instructions from user-provided values and reduce injection risk.",

      examples:
        "Parameterized SQL, least-privilege accounts, TLS connections, encrypted backups, and secrets management.",

      usage:
        "Apply database security controls in every production application.",

      mistakes:
        "Hard-coding credentials, using database admin accounts from applications, and constructing raw SQL from untrusted strings.",

      realWorld:
        "Production applications should connect with an account that has only the permissions required by the application.",

      practicals: [
        makePractical(
          "db-security-1",
          "Parameterized Query",
          "Use a parameter placeholder.",
          "",
          `SELECT *
FROM users
WHERE email = $1;`,
          [{ type: "contains", value: "$1" }]
        ),
        makePractical(
          "db-security-2",
          "Environment Secret",
          "Read a database password from an environment variable.",
          "",
          `const password = process.env.DB_PASSWORD;`,
          [{ type: "contains", value: "process.env.DB_PASSWORD" }]
        ),
        makePractical(
          "db-security-3",
          "Least Privilege",
          "Document a least-privilege rule.",
          "",
          `// Application database users should have only required permissions.`,
          [{ type: "contains", value: "required permissions" }]
        ),
        makePractical(
          "db-security-4",
          "Avoid Raw Input",
          "Do not concatenate user input into SQL.",
          "",
          `const query = "SELECT * FROM users WHERE email = $1";`,
          [{ type: "contains", value: "$1" }]
        ),
        makePractical(
          "db-security-5",
          "Protect Connection",
          "Document encrypted database connections.",
          "",
          `// Use TLS/encrypted connections for production database traffic.`,
          [{ type: "contains", value: "TLS" }]
        ),
        makePractical(
          "db-security-6",
          "Protect Backups",
          "Document backup protection.",
          "",
          `// Production backups should be encrypted and access-controlled.`,
          [{ type: "contains", value: "encrypted" }]
        ),
      ],

      quickChecks: [
        {
          question: "What is least privilege?",
          answer: "Give only the permissions required.",
        },
        {
          question: "Why use parameterized queries?",
          answer: "To reduce injection risk.",
        },
        {
          question: "Where should database passwords be stored?",
          answer: "Secure environment or secret management systems.",
        },
      ],
    }),

    makeTopic({
      id: "database-connection-pooling",
      title: "Database Connection Pooling",
      description:
        "Understand connection pools and efficient database connections.",

      explanation:
        "A connection pool maintains reusable database connections instead of creating a new connection for every request.",

      why:
        "Creating connections repeatedly can be expensive and reduce application performance.",

      how:
        "The application borrows a connection from the pool, performs database work, and returns the connection to the pool.",

      syntax:
        `const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});`,

      syntaxExplanation:
        "The pool manages reusable database connections and controls how many can be active.",

      examples:
        "PostgreSQL pools and connection management in backend services.",

      usage:
        "Use connection pools for production applications handling concurrent database requests.",

      mistakes:
        "Opening a new connection per request, configuring an unnecessarily large pool, and failing to close resources during shutdown.",

      realWorld:
        "A Node.js API handling many simultaneous users benefits from controlled connection reuse.",

      practicals: [
        makePractical(
          "pool-1",
          "Create Pool",
          "Create a PostgreSQL connection pool.",
          "",
          `const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});`,
          [{ type: "contains", value: "new Pool" }]
        ),
        makePractical(
          "pool-2",
          "Query Through Pool",
          "Run a query through the pool.",
          "",
          `const result = await pool.query(
  "SELECT * FROM users"
);`,
          [{ type: "contains", value: "pool.query" }]
        ),
        makePractical(
          "pool-3",
          "Use Environment URL",
          "Configure the pool using DATABASE_URL.",
          "",
          `connectionString: process.env.DATABASE_URL`,
          [{ type: "contains", value: "DATABASE_URL" }]
        ),
        makePractical(
          "pool-4",
          "Limit Pool Size",
          "Configure a maximum pool size.",
          "",
          `const pool = new Pool({
  max: 10
});`,
          [{ type: "contains", value: "max: 10" }]
        ),
        makePractical(
          "pool-5",
          "Explain Reuse",
          "Document why pooling is useful.",
          "",
          `// Pooling reuses database connections across requests.`,
          [{ type: "contains", value: "reuses" }]
        ),
        makePractical(
          "pool-6",
          "Graceful Shutdown",
          "Close the pool during shutdown.",
          "",
          `await pool.end();`,
          [{ type: "contains", value: "pool.end" }]
        ),
      ],

      quickChecks: [
        {
          question: "What does a connection pool do?",
          answer: "Reuses a controlled set of database connections.",
        },
        {
          question: "Why avoid a new connection per request?",
          answer: "Connection creation has overhead.",
        },
        {
          question: "Why configure pool size?",
          answer: "To control database resource usage.",
        },
      ],
    }),

    makeTopic({
      id: "api-caching",
      title: "API & Database Caching",
      description:
        "Use caching concepts to reduce repeated expensive database operations.",

      explanation:
        "Caching stores frequently used results temporarily so future requests can be served faster.",

      why:
        "Caching can reduce database load and improve response times for repeated reads.",

      how:
        "The server checks the cache first. If data exists, it returns the cached value; otherwise it queries the database and stores the result.",

      syntax:
        `const cached = await cache.get(key);

if (cached) {
  return res.json(JSON.parse(cached));
}`,

      syntaxExplanation:
        "The cache lookup happens before the database query.",

      examples:
        "Redis caching, product lists, public configuration, and expensive aggregation results.",

      usage:
        "Use caching for data that is frequently read and can tolerate controlled staleness.",

      mistakes:
        "Caching sensitive data incorrectly, never expiring entries, and forgetting cache invalidation.",

      realWorld:
        "A frequently requested public portfolio could be cached for a short period.",

      practicals: [
        makePractical(
          "cache-1",
          "Create Cache Key",
          "Create a cache key for a user.",
          "",
          `const key = \`user:\${userId}\`;`,
          [{ type: "contains", value: "user:" }]
        ),
        makePractical(
          "cache-2",
          "Read Cache",
          "Read a cached value.",
          "",
          `const cached = await cache.get(key);`,
          [{ type: "contains", value: "cache.get" }]
        ),
        makePractical(
          "cache-3",
          "Return Cached Data",
          "Return cached JSON when available.",
          "",
          `if (cached) {
  return res.json(JSON.parse(cached));
}`,
          [{ type: "contains", value: "JSON.parse" }]
        ),
        makePractical(
          "cache-4",
          "Set Cache",
          "Store a database result.",
          "",
          `await cache.set(key, JSON.stringify(user));`,
          [{ type: "contains", value: "cache.set" }]
        ),
        makePractical(
          "cache-5",
          "Add Expiration",
          "Store a cached value with an expiration option.",
          "",
          `await cache.set(
  key,
  JSON.stringify(user),
  { EX: 300 }
);`,
          [{ type: "contains", value: "EX" }]
        ),
        makePractical(
          "cache-6",
          "Invalidate Cache",
          "Delete a cached value after an update.",
          "",
          `await cache.del(key);`,
          [{ type: "contains", value: "cache.del" }]
        ),
      ],

      quickChecks: [
        {
          question: "Why use caching?",
          answer: "To reduce repeated expensive operations.",
        },
        {
          question: "What is cache invalidation?",
          answer: "Removing or updating stale cached data.",
        },
        {
          question: "Should every piece of data be cached?",
          answer: "No.",
        },
      ],
    }),

    makeTopic({
      id: "api-versioning",
      title: "REST API Versioning",
      description:
        "Manage API evolution without unexpectedly breaking existing clients.",

      explanation:
        "API versioning allows different clients to use compatible versions of an API while newer versions are introduced.",

      why:
        "Production APIs often evolve while older mobile, web, or partner clients still depend on previous behavior.",

      how:
        "Versions can be represented in URLs, headers, or other agreed conventions.",

      syntax:
        `app.use("/api/v1/users", userRoutesV1);
app.use("/api/v2/users", userRoutesV2);`,

      syntaxExplanation:
        "The URL identifies which version of the resource API the client is requesting.",

      examples:
        "/api/v1/users and /api/v2/users.",

      usage:
        "Use versioning when breaking changes cannot be introduced transparently.",

      mistakes:
        "Changing response formats without notice and maintaining versions indefinitely without a retirement strategy.",

      realWorld:
        "A public API can continue supporting v1 while clients migrate to v2.",

      practicals: [
        makePractical(
          "versioning-1",
          "Create V1 Route",
          "Mount a v1 users API.",
          "",
          `app.use("/api/v1/users", userRoutesV1);`,
          [{ type: "contains", value: "/api/v1/users" }]
        ),
        makePractical(
          "versioning-2",
          "Create V2 Route",
          "Mount a v2 users API.",
          "",
          `app.use("/api/v2/users", userRoutesV2);`,
          [{ type: "contains", value: "/api/v2/users" }]
        ),
        makePractical(
          "versioning-3",
          "Document Version",
          "Add an API version comment.",
          "",
          `// API v1 remains supported for existing clients.`,
          [{ type: "contains", value: "v1" }]
        ),
        makePractical(
          "versioning-4",
          "Version Response",
          "Return a version field.",
          "",
          `res.json({
  version: "v2",
  data
});`,
          [{ type: "contains", value: 'version: "v2"' }]
        ),
        makePractical(
          "versioning-5",
          "Migration Notice",
          "Document a planned migration.",
          "",
          `// Clients should migrate from v1 to v2 before v1 retirement.`,
          [{ type: "contains", value: "migrate" }]
        ),
        makePractical(
          "versioning-6",
          "Separate Controllers",
          "Use separate controllers for breaking versions.",
          "",
          `import userControllerV2 from "./userControllerV2.js";`,
          [{ type: "contains", value: "userControllerV2" }]
        ),
      ],

      quickChecks: [
        {
          question: "Why version an API?",
          answer: "To evolve APIs without unexpectedly breaking clients.",
        },
        {
          question: "Give an example of URL versioning.",
          answer: "/api/v1/users.",
        },
        {
          question: "Should old versions exist forever?",
          answer: "Usually no; they should have a documented retirement plan.",
        },
      ],
    }),

    makeTopic({
      id: "database-observability",
      title: "Database Monitoring & Observability",
      description:
        "Monitor database health, errors, latency, and resource usage.",

      explanation:
        "Database observability involves collecting metrics, logs, and traces that help engineers understand system behavior.",

      why:
        "Monitoring helps detect slow queries, connection exhaustion, failures, and unusual database activity.",

      how:
        "Applications and infrastructure emit metrics and logs that can be analyzed over time.",

      syntax:
        `console.log({
  operation: "findUsers",
  durationMs
});`,

      syntaxExplanation:
        "Structured logs make database operations easier to search and analyze.",

      examples:
        "Query latency, error rate, active connections, database CPU, memory, and slow query logs.",

      usage:
        "Use observability in staging and production systems.",

      mistakes:
        "Logging passwords or sensitive data, monitoring only uptime, and ignoring latency trends.",

      realWorld:
        "A SaaS platform can alert engineers when database latency or error rates exceed normal thresholds.",

      practicals: [
        makePractical(
          "observability-1",
          "Measure Query Time",
          "Measure a database operation duration.",
          "",
          `const start = Date.now();

const users = await User.find();

const durationMs = Date.now() - start;`,
          [{ type: "contains", value: "durationMs" }]
        ),
        makePractical(
          "observability-2",
          "Log Query Metric",
          "Log the operation and duration.",
          "",
          `console.log({
  operation: "findUsers",
  durationMs
});`,
          [{ type: "contains", value: "operation" }]
        ),
        makePractical(
          "observability-3",
          "Log Error",
          "Log a database error.",
          "",
          `console.error("Database query failed", error);`,
          [{ type: "contains", value: "Database query failed" }]
        ),
        makePractical(
          "observability-4",
          "Track Status",
          "Create a health status object.",
          "",
          `const health = {
  database: "connected"
};`,
          [{ type: "contains", value: "database" }]
        ),
        makePractical(
          "observability-5",
          "Avoid Sensitive Logs",
          "Document that passwords must not be logged.",
          "",
          `// Never log passwords, tokens, or database credentials.`,
          [{ type: "contains", value: "Never log passwords" }]
        ),
        makePractical(
          "observability-6",
          "Database Health Endpoint",
          "Return a simple database health response.",
          "",
          `res.json({
  database: "ok"
});`,
          [{ type: "contains", value: 'database: "ok"' }]
        ),
      ],

      quickChecks: [
        {
          question: "What is observability?",
          answer: "Understanding system behavior through telemetry.",
        },
        {
          question: "Name three useful database metrics.",
          answer: "Latency, errors, and active connections.",
        },
        {
          question: "Should secrets be logged?",
          answer: "No.",
        },
      ],
    }),

    makeTopic({
      id: "api-testing",
      title: "Database API Testing",
      description:
        "Test database-backed API endpoints for correct behavior and failures.",

      explanation:
        "API testing verifies that endpoints return the expected status codes, data, validation errors, and database changes.",

      why:
        "Testing protects database-backed features from regressions and incorrect behavior.",

      how:
        "Tests send requests to API endpoints and assert responses and database state.",

      syntax:
        `expect(response.status).toBe(201);
expect(response.body.email).toBe("rahul@example.com");`,

      syntaxExplanation:
        "Assertions compare actual API results with expected behavior.",

      examples:
        "Create user, login, retrieve resource, update resource, delete resource, validation failures.",

      usage:
        "Use automated tests for important APIs before deploying changes.",

      mistakes:
        "Testing only successful requests, sharing production databases with tests, and leaving test data behind.",

      realWorld:
        "A CI pipeline can run API tests against a dedicated test database before merging code.",

      practicals: [
        makePractical(
          "api-testing-1",
          "Assert Status",
          "Assert that an API returns 200.",
          "",
          `expect(response.status).toBe(200);`,
          [{ type: "contains", value: "toBe(200)" }]
        ),
        makePractical(
          "api-testing-2",
          "Assert Created",
          "Assert that a create API returns 201.",
          "",
          `expect(response.status).toBe(201);`,
          [{ type: "contains", value: "toBe(201)" }]
        ),
        makePractical(
          "api-testing-3",
          "Assert Response",
          "Check the returned email.",
          "",
          `expect(response.body.email)
  .toBe("rahul@example.com");`,
          [{ type: "contains", value: "response.body.email" }]
        ),
        makePractical(
          "api-testing-4",
          "Test Validation",
          "Expect a 400 response for invalid input.",
          "",
          `expect(response.status).toBe(400);`,
          [{ type: "contains", value: "toBe(400)" }]
        ),
        makePractical(
          "api-testing-5",
          "Test Missing Resource",
          "Expect 404 for a missing resource.",
          "",
          `expect(response.status).toBe(404);`,
          [{ type: "contains", value: "toBe(404)" }]
        ),
        makePractical(
          "api-testing-6",
          "Use Test Database",
          "Document that automated tests should use a separate database.",
          "",
          `// Automated tests must use an isolated test database.`,
          [{ type: "contains", value: "test database" }]
        ),
      ],

      quickChecks: [
        {
          question: "Why test APIs?",
          answer: "To verify behavior and prevent regressions.",
        },
        {
          question: "Should tests use production data?",
          answer: "No.",
        },
        {
          question: "What should API tests check?",
          answer: "Status codes, responses, validation, and data changes.",
        },
      ],
    }),
  ],
};

/* =========================================================
   INDUSTRY / PRACTICAL
   ========================================================= */

const industryPractical = {
  id: "industry-practical",
  name: "Industry / Practical",
  description:
    "Build production-style database and REST API systems.",

  topics: [
    makeTopic({
      id: "production-database-architecture",
      title: "Production Database Architecture",
      description:
        "Design database architecture for reliable production applications.",

      explanation:
        "Production database architecture considers availability, security, backups, scaling, monitoring, connection management, and failure recovery.",

      why:
        "A production system must continue serving users reliably as traffic and data grow.",

      how:
        "Applications use secure connections, controlled credentials, backups, monitoring, indexes, and carefully designed data access patterns.",

      syntax:
        "Application → API → Database Connection Pool → Database",

      syntaxExplanation:
        "The application communicates through backend services rather than exposing the database directly to browsers.",

      examples:
        "MongoDB Atlas, PostgreSQL managed services, private networking, backups, replicas, and monitoring.",

      usage:
        "Use production architecture when deploying applications for real users.",

      mistakes:
        "Exposing databases publicly, using admin credentials, skipping backups, and deploying without monitoring.",

      realWorld:
        "DevFolio-AI production infrastructure should isolate database credentials and allow only the backend to access the database.",

      practicals: [
        makePractical(
          "prod-db-1",
          "Create Architecture",
          "Document the production data flow.",
          "",
          `// Browser → Express API → Database → Response`,
          [{ type: "contains", value: "Express API" }]
        ),
        makePractical(
          "prod-db-2",
          "Use Secret",
          "Read the production database URL securely.",
          "",
          `const databaseUrl = process.env.DATABASE_URL;`,
          [{ type: "contains", value: "DATABASE_URL" }]
        ),
        makePractical(
          "prod-db-3",
          "Health Check",
          "Create a database health response.",
          "",
          `res.json({
  database: "healthy"
});`,
          [{ type: "contains", value: "healthy" }]
        ),
        makePractical(
          "prod-db-4",
          "Connection Failure",
          "Handle database startup failure.",
          "",
          `try {
  await connectDatabase();
} catch (error) {
  console.error("Database connection failed");
  process.exit(1);
}`,
          [{ type: "contains", value: "process.exit" }]
        ),
        makePractical(
          "prod-db-5",
          "Production Backup",
          "Document a production backup requirement.",
          "",
          `// Enable automated production database backups.`,
          [{ type: "contains", value: "automated" }]
        ),
        makePractical(
          "prod-db-6",
          "Production Security",
          "Document database access restriction.",
          "",
          `// Only backend services should access the production database.`,
          [{ type: "contains", value: "backend services" }]
        ),
      ],

      quickChecks: [
        {
          question: "Should browsers connect directly to production databases?",
          answer: "No.",
        },
        {
          question: "Why monitor databases?",
          answer: "To detect failures and performance problems.",
        },
        {
          question: "Where should production credentials live?",
          answer: "Secure environment or secret management systems.",
        },
      ],
    }),

    makeTopic({
      id: "scalable-rest-api",
      title: "Build a Scalable REST API",
      description:
        "Combine routing, validation, authentication, database access, pagination, and errors.",

      explanation:
        "A scalable REST API separates concerns and uses efficient database access, validation, security, and predictable responses.",

      why:
        "A clean API architecture is easier to scale, test, maintain, and operate.",

      how:
        "Requests pass through routing, middleware, controllers, services, and database layers before a structured response is returned.",

      syntax:
        "Route → Middleware → Controller → Service → Database → Response",

      syntaxExplanation:
        "Each layer has a focused responsibility instead of putting the entire operation into one route function.",

      examples:
        "User APIs, resume APIs, portfolio APIs, product APIs, and internship APIs.",

      usage:
        "Use layered architecture for applications expected to grow beyond a small prototype.",

      mistakes:
        "Huge controllers, duplicated validation, missing pagination, and direct database logic scattered throughout routes.",

      realWorld:
        "DevFolio-AI can separate resume routes, resume controllers, resume services, and resume models.",

      practicals: [
        makePractical(
          "scalable-api-1",
          "Create Route Layer",
          "Create a resource route.",
          "",
          `router.get("/resumes", resumeController.getResumes);`,
          [{ type: "contains", value: "resumeController" }]
        ),
        makePractical(
          "scalable-api-2",
          "Add Middleware",
          "Protect the resume route.",
          "",
          `router.get(
  "/resumes",
  requireAuth,
  resumeController.getResumes
);`,
          [{ type: "contains", value: "requireAuth" }]
        ),
        makePractical(
          "scalable-api-3",
          "Create Controller",
          "Create a controller that calls a service.",
          "",
          `const getResumes = async (req, res) => {
  const resumes = await resumeService.getUserResumes(
    req.user.id
  );

  res.json(resumes);
};`,
          [{ type: "contains", value: "resumeService" }]
        ),
        makePractical(
          "scalable-api-4",
          "Add Pagination",
          "Pass page and limit to a service.",
          "",
          `const page = Number(req.query.page) || 1;
const limit = Number(req.query.limit) || 10;

const resumes = await resumeService.getUserResumes(
  req.user.id,
  { page, limit }
);`,
          [{ type: "contains", value: "limit" }]
        ),
        makePractical(
          "scalable-api-5",
          "Handle Error",
          "Return a safe server error.",
          "",
          `try {
  const resumes = await resumeService.getUserResumes(req.user.id);
  res.json(resumes);
} catch (error) {
  console.error(error);
  res.status(500).json({
    message: "Unable to retrieve resumes"
  });
}`,
          [{ type: "contains", value: "Unable to retrieve resumes" }]
        ),
        makePractical(
          "scalable-api-6",
          "Separate Service",
          "Create a service function for database access.",
          "",
          `const getUserResumes = (userId) => {
  return Resume.find({ user: userId });
};`,
          [{ type: "contains", value: "getUserResumes" }]
        ),
      ],

      quickChecks: [
        {
          question: "Why separate layers?",
          answer: "To keep responsibilities clear and maintainable.",
        },
        {
          question: "Where should database logic normally live?",
          answer: "A service/data-access layer.",
        },
        {
          question: "Why paginate large resources?",
          answer: "To control response size and database load.",
        },
      ],
    }),

    makeTopic({
      id: "database-migration-strategy",
      title: "Production Database Migration Strategy",
      description:
        "Plan safe schema and data changes for production applications.",

      explanation:
        "Production migrations must account for existing data, application compatibility, rollback strategies, and deployment order.",

      why:
        "Unsafe database changes can cause downtime or make existing application versions incompatible.",

      how:
        "Teams introduce compatible changes first, deploy application changes, migrate data where necessary, and remove obsolete structures later.",

      syntax:
        "Expand → Deploy → Migrate → Verify → Contract",

      syntaxExplanation:
        "The expand/contract approach reduces the risk of breaking old and new application versions during deployment.",

      examples:
        "Adding nullable columns, backfilling data, switching application reads, then removing old fields.",

      usage:
        "Use controlled migration strategies for production schema changes.",

      mistakes:
        "Dropping columns immediately, changing types without migration planning, and skipping backups.",

      realWorld:
        "A production SaaS application may need to add new resume fields without breaking users running older frontend versions.",

      practicals: [
        makePractical(
          "migration-strategy-1",
          "Expand Step",
          "Add a new nullable field.",
          "",
          `ALTER TABLE users
ADD COLUMN phone VARCHAR(20) NULL;`,
          [{ type: "contains", value: "ADD COLUMN" }]
        ),
        makePractical(
          "migration-strategy-2",
          "Backfill Data",
          "Write an example data backfill.",
          "",
          `UPDATE users
SET phone = 'UNKNOWN'
WHERE phone IS NULL;`,
          [{ type: "contains", value: "UPDATE users" }]
        ),
        makePractical(
          "migration-strategy-3",
          "Verify Data",
          "Count rows that still need migration.",
          "",
          `SELECT COUNT(*)
FROM users
WHERE phone IS NULL;`,
          [{ type: "contains", value: "COUNT" }]
        ),
        makePractical(
          "migration-strategy-4",
          "Document Deployment Order",
          "Write the safe deployment order.",
          "",
          `// 1. Expand schema
// 2. Deploy compatible application
// 3. Backfill data
// 4. Verify
// 5. Remove obsolete structure`,
          [{ type: "contains", value: "Backfill data" }]
        ),
        makePractical(
          "migration-strategy-5",
          "Backup Before Migration",
          "Document a backup requirement.",
          "",
          `// Take a verified backup before risky production migrations.`,
          [{ type: "contains", value: "verified backup" }]
        ),
        makePractical(
          "migration-strategy-6",
          "Avoid Immediate Drop",
          "Document why destructive changes should be delayed.",
          "",
          `// Delay destructive schema changes until all clients are compatible.`,
          [{ type: "contains", value: "Delay destructive" }]
        ),
      ],

      quickChecks: [
        {
          question: "What is expand/contract?",
          answer: "A safer staged approach to schema changes.",
        },
        {
          question: "Why backfill data?",
          answer: "To populate newly introduced fields.",
        },
        {
          question: "Why delay destructive changes?",
          answer: "Older application versions may still depend on them.",
        },
      ],
    }),

    makeTopic({
      id: "database-failure-recovery",
      title: "Database Failure Recovery",
      description:
        "Plan for database outages, failed queries, and recovery scenarios.",

      explanation:
        "Failure recovery ensures an application can respond safely when a database becomes unavailable or data operations fail.",

      why:
        "Databases can fail because of network problems, infrastructure failures, configuration mistakes, or operational incidents.",

      how:
        "Applications detect failures, return safe responses, retry appropriate operations, use backups, and follow recovery procedures.",

      syntax:
        `try {
  await connectDatabase();
} catch (error) {
  console.error("Database unavailable");
}`,

      syntaxExplanation:
        "Connection failures must be detected and handled without exposing internal details to clients.",

      examples:
        "Connection retries, health checks, backups, restore procedures, failover, and incident response.",

      usage:
        "Use recovery planning for production applications.",

      mistakes:
        "Retrying unsafe operations indefinitely, having no backup verification, and ignoring database health alerts.",

      realWorld:
        "A production application may temporarily return a controlled service-unavailable response while the database is recovering.",

      practicals: [
        makePractical(
          "recovery-1",
          "Detect Failure",
          "Catch a database connection failure.",
          "",
          `try {
  await connectDatabase();
} catch (error) {
  console.error("Database unavailable");
}`,
          [{ type: "contains", value: "Database unavailable" }]
        ),
        makePractical(
          "recovery-2",
          "Return Service Unavailable",
          "Return HTTP 503 when a dependency is unavailable.",
          "",
          `res.status(503).json({
  message: "Service temporarily unavailable"
});`,
          [{ type: "contains", value: "503" }]
        ),
        makePractical(
          "recovery-3",
          "Health State",
          "Represent database health.",
          "",
          `const databaseHealth = {
  status: "unavailable"
};`,
          [{ type: "contains", value: "unavailable" }]
        ),
        makePractical(
          "recovery-4",
          "Recovery Procedure",
          "Document a recovery sequence.",
          "",
          `// Detect → Assess → Restore → Verify → Resume traffic`,
          [{ type: "contains", value: "Restore" }]
        ),
        makePractical(
          "recovery-5",
          "Backup Verification",
          "Document backup restore testing.",
          "",
          `// Regularly verify that backups can actually be restored.`,
          [{ type: "contains", value: "restored" }]
        ),
        makePractical(
          "recovery-6",
          "Avoid Infinite Retry",
          "Document a retry limit.",
          "",
          `const MAX_RETRIES = 3;`,
          [{ type: "contains", value: "MAX_RETRIES" }]
        ),
      ],

      quickChecks: [
        {
          question: "What status can represent temporary dependency failure?",
          answer: "503 Service Unavailable.",
        },
        {
          question: "Why test backups?",
          answer: "A backup is useful only if it can be restored.",
        },
        {
          question: "Should retries be infinite?",
          answer: "No.",
        },
      ],
    }),

    makeTopic({
      id: "full-database-rest-api-project",
      title: "Build a Database-Backed REST API",
      description:
        "Build a complete production-style backend using a database and REST API.",

      explanation:
        "The final project combines database design, models, CRUD operations, validation, authentication-aware queries, pagination, error handling, and API testing.",

      why:
        "A complete backend project demonstrates that you can connect individual database and API concepts into a working application.",

      how:
        "The project follows the flow: request → route → middleware → controller → service → database → response.",

      syntax:
        `POST   /api/resumes
GET    /api/resumes
GET    /api/resumes/:id
PATCH  /api/resumes/:id
DELETE /api/resumes/:id`,

      syntaxExplanation:
        "These endpoints provide a complete CRUD API for a resume resource.",

      examples:
        "Resume manager, portfolio API, internship tracker, job application tracker, or simple e-commerce backend.",

      usage:
        "Use this project as a portfolio-level demonstration of database and REST API skills.",

      mistakes:
        "Skipping validation, exposing private records, hard-coding secrets, returning inconsistent responses, and failing to test error cases.",

      realWorld:
        "This project can become the backend foundation for DevFolio-AI's resume and portfolio features.",

      practicals: [
        makePractical(
          "final-project-1",
          "Create Resume Schema",
          "Create a Mongoose Resume schema.",
          "",
          `const resumeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  title: {
    type: String,
    required: true
  }
});`,
          [{ type: "contains", value: "resumeSchema" }]
        ),
        makePractical(
          "final-project-2",
          "Create Resume Route",
          "Create the POST resume route.",
          "",
          `router.post(
  "/resumes",
  requireAuth,
  createResume
);`,
          [{ type: "contains", value: "createResume" }]
        ),
        makePractical(
          "final-project-3",
          "Create Resume",
          "Create a resume belonging to the authenticated user.",
          "",
          `const resume = await Resume.create({
  user: req.user.id,
  title: req.body.title
});

res.status(201).json(resume);`,
          [{ type: "contains", value: "Resume.create" }]
        ),
        makePractical(
          "final-project-4",
          "Get User Resumes",
          "Retrieve resumes owned by the authenticated user.",
          "",
          `const resumes = await Resume.find({
  user: req.user.id
});

res.json(resumes);`,
          [{ type: "contains", value: "Resume.find" }]
        ),
        makePractical(
          "final-project-5",
          "Update Resume",
          "Update an owned resume.",
          "",
          `const resume = await Resume.findOneAndUpdate(
  {
    _id: req.params.id,
    user: req.user.id
  },
  req.body,
  { new: true }
);

res.json(resume);`,
          [{ type: "contains", value: "findOneAndUpdate" }]
        ),
        makePractical(
          "final-project-6",
          "Delete Resume",
          "Delete an owned resume.",
          "",
          `await Resume.findOneAndDelete({
  _id: req.params.id,
  user: req.user.id
});

res.status(204).send();`,
          [{ type: "contains", value: "findOneAndDelete" }]
        ),
      ],

      quickChecks: [
        {
          question: "What does the final project combine?",
          answer: "Database, CRUD, validation, authentication, APIs, and testing.",
        },
        {
          question: "Why filter resumes by user?",
          answer: "To enforce ownership and privacy.",
        },
        {
          question: "What HTTP method can update a resume?",
          answer: "PATCH or PUT.",
        },
      ],
    }),

    makeTopic({
      id: "production-api-checklist",
      title: "Production API Checklist",
      description:
        "Review security, validation, performance, reliability, and deployment readiness.",

      explanation:
        "A production-ready API requires more than working endpoints. It needs security, validation, observability, performance controls, and reliable deployment practices.",

      why:
        "Production systems serve real users and must handle invalid requests, failures, increasing traffic, and operational incidents.",

      how:
        "Teams use checklists and automated tests to verify security, database connectivity, API behavior, logging, monitoring, backups, and deployment configuration.",

      syntax:
        "Production checklist:\n✓ Authentication\n✓ Authorization\n✓ Validation\n✓ Rate limiting\n✓ Secure secrets\n✓ Database backups\n✓ Logging\n✓ Monitoring\n✓ Tests",

      syntaxExplanation:
        "Each item represents a category of production readiness rather than a single code statement.",

      examples:
        "Secure environment variables, authenticated routes, database indexes, automated backups, API tests, and health checks.",

      usage:
        "Use the checklist before releasing a backend to real users.",

      mistakes:
        "Considering an API production-ready only because it works locally.",

      realWorld:
        "Before launching DevFolio-AI to college users, backend APIs should pass security, reliability, and database readiness checks.",

      practicals: [
        makePractical(
          "production-checklist-1",
          "Authentication Check",
          "Add an authentication middleware to a private route.",
          "",
          `router.get(
  "/private",
  requireAuth,
  privateController
);`,
          [{ type: "contains", value: "requireAuth" }]
        ),
        makePractical(
          "production-checklist-2",
          "Validation Check",
          "Reject missing required data.",
          "",
          `if (!req.body.title) {
  return res.status(400).json({
    message: "Title is required"
  });
}`,
          [{ type: "contains", value: "Title is required" }]
        ),
        makePractical(
          "production-checklist-3",
          "Rate Limit Check",
          "Apply a rate limiter.",
          "",
          `app.use(limiter);`,
          [{ type: "contains", value: "limiter" }]
        ),
        makePractical(
          "production-checklist-4",
          "Health Check",
          "Create an API health endpoint.",
          "",
          `app.get("/health", (req, res) => {
  res.json({
    status: "ok"
  });
});`,
          [{ type: "contains", value: "/health" }]
        ),
        makePractical(
          "production-checklist-5",
          "Database Check",
          "Add a production database backup reminder.",
          "",
          `// Verify automated database backups before production release.`,
          [{ type: "contains", value: "database backups" }]
        ),
        makePractical(
          "production-checklist-6",
          "Final Review",
          "Create a simple readiness object.",
          "",
          `const productionReady = {
  authentication: true,
  validation: true,
  backups: true,
  monitoring: true,
  tests: true
};`,
          [{ type: "contains", value: "productionReady" }]
        ),
      ],

      quickChecks: [
        {
          question: "Name three production API requirements.",
          answer: "Security, validation, monitoring.",
        },
        {
          question: "Why use a health endpoint?",
          answer: "To report application/dependency health.",
        },
        {
          question: "Is local success enough for production?",
          answer: "No.",
        },
      ],
    }),

    makeTopic({
      id: "database-rest-capstone",
      title: "Database & REST API Capstone",
      description:
        "Complete a job-ready backend project combining the module's major concepts.",

      explanation:
        "The capstone requires designing a database, implementing REST endpoints, validating input, securing resources, handling failures, optimizing queries, and testing the complete API.",

      why:
        "A capstone demonstrates practical ability rather than isolated knowledge of individual database commands.",

      how:
        "Plan resources → design data model → create models → implement routes → add middleware → implement CRUD → test → optimize → deploy.",

      syntax:
        "Project flow:\nRequirements → Data Model → API Design → Implementation → Testing → Security → Deployment",

      syntaxExplanation:
        "The workflow moves from requirements to implementation and then validates the system before release.",

      examples:
        "Resume management API, internship tracker, job application API, portfolio backend, or e-commerce API.",

      usage:
        "Use the capstone as a portfolio project and interview discussion topic.",

      mistakes:
        "Starting implementation without API/data design, skipping authorization, and failing to document endpoints.",

      realWorld:
        "A strong capstone can become a real backend service used by the DevFolio-AI frontend.",

      practicals: [
        makePractical(
          "capstone-1",
          "Define Resource",
          "Define a resume resource.",
          "",
          `const resumeResource = {
  title: "Resume",
  owner: "User",
  fields: ["title", "summary", "skills", "projects"]
};`,
          [{ type: "contains", value: "resumeResource" }]
        ),
        makePractical(
          "capstone-2",
          "Define Endpoints",
          "Define CRUD endpoints for resumes.",
          "",
          `GET    /api/resumes
POST   /api/resumes
GET    /api/resumes/:id
PATCH  /api/resumes/:id
DELETE /api/resumes/:id`,
          [{ type: "contains", value: "/api/resumes" }]
        ),
        makePractical(
          "capstone-3",
          "Secure Resource",
          "Protect the resume route.",
          "",
          `router.get(
  "/resumes",
  requireAuth,
  getResumes
);`,
          [{ type: "contains", value: "requireAuth" }]
        ),
        makePractical(
          "capstone-4",
          "Validate Input",
          "Validate a resume title.",
          "",
          `if (!req.body.title) {
  return res.status(400).json({
    message: "Resume title is required"
  });
}`,
          [{ type: "contains", value: "Resume title is required" }]
        ),
        makePractical(
          "capstone-5",
          "Test API",
          "Create an assertion for a successful response.",
          "",
          `expect(response.status).toBe(200);`,
          [{ type: "contains", value: "toBe(200)" }]
        ),
        makePractical(
          "capstone-6",
          "Capstone Readiness",
          "Create a checklist object.",
          "",
          `const capstoneReady = {
  database: true,
  crud: true,
  authentication: true,
  validation: true,
  testing: true,
  deployment: true
};`,
          [{ type: "contains", value: "capstoneReady" }]
        ),
      ],

      quickChecks: [
        {
          question: "What is the purpose of the capstone?",
          answer: "To demonstrate integrated database and REST API skills.",
        },
        {
          question: "What should be designed before implementation?",
          answer: "The data model and API structure.",
        },
        {
          question: "What makes the project job-ready?",
          answer: "Working features plus security, testing, reliability, and documentation.",
        },
      ],
    }),
  ],
};

/* =========================================================
   MODULE
   ========================================================= */

const databasesRestApis = {
  id: "databases-rest-apis",
  role: "Databases & REST APIs",
  category: "Full Stack Development",

  title: "Databases & REST APIs",

  description:
    "Learn relational and NoSQL databases, MongoDB, SQL, Mongoose, CRUD operations, REST API architecture, validation, security, performance, and production database practices.",

  skills: [
    "SQL",
    "MongoDB",
    "Mongoose",
    "Database Design",
    "CRUD",
    "REST APIs",
    "API Validation",
    "Pagination",
    "Database Security",
    "Database Performance",
    "API Testing",
  ],

  levels: [
    basic,
    core,
    intermediate,
    advanced,
    industryPractical,
  ],
};

export default databasesRestApis;