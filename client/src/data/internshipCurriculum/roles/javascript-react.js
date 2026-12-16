// client/src/data/internshipCurriculum/roles/javascript-react.js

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
  when,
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
        content: when,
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

  practicals: practicals.map((practical, index) => ({
    id: `${id}-practical-${index + 1}`,
    ...practical,
  })),

  quickChecks,
});

const javascriptReact = {
  id: "javascript-react",
   name: "JavaScript & React",
  
  title: "JavaScript & React",
  description:
    "Build strong JavaScript foundations and progress toward modern React application development.",

  levels: [
    {
      id: "basic",
      name: "Basic",
      description:
        "Build a strong JavaScript foundation and learn the language constructs used in frontend development.",

      topics: [
        makeTopic({
          id: "javascript-introduction",
          title: "JavaScript Introduction",
          description:
            "Understand JavaScript, how it runs, and how it adds behavior and logic to web applications.",

          explanation:
            "JavaScript is a programming language used to add logic, interaction, and dynamic behavior to applications. It runs in browsers and can also run on servers through environments such as Node.js.",

          why:
            "JavaScript allows applications to respond to user actions, process information, validate input, communicate with APIs, and build interactive interfaces.",

          how:
            "A browser loads JavaScript and executes it using a JavaScript engine. The program evaluates statements, expressions, functions, events, and browser APIs.",

          syntax:
            'const name = "Rahul";\nconsole.log(name);',

          syntaxExplanation:
            "`const` creates a variable binding. `name` is the identifier, the string is the value, and `console.log()` prints the value to the console.",

          examples:
            'const firstName = "Rahul";\nconst message = `Welcome, ${firstName}!`;\nconsole.log(message);',

          when:
            "Use JavaScript whenever a web application needs programming logic, interaction, validation, calculations, API communication, or dynamic UI behavior.",

          mistakes:
            "Common mistakes include confusing assignment with comparison, ignoring case sensitivity, using undeclared variables, and not checking console errors.",

          realWorld:
            "JavaScript powers interactive websites, dashboards, e-commerce applications, browser tools, frontend frameworks, and backend services.",

          practicals: [
            {
              title: "Create a JavaScript Program",
              instructions:
                "Create variables for your name, role, and learning goal and print them.",
              starterCode:
                'const name = "";\nconst role = "";\nconst goal = "";\n\n// Print the values.',
              solution:
                'const name = "Rahul";\nconst role = "Full Stack Developer Intern";\nconst goal = "Learn JavaScript and React";\n\nconsole.log(name);\nconsole.log(role);\nconsole.log(goal);',
              checks: [
                { type: "contains", value: "const" },
                { type: "contains", value: "console.log" },
              ],
            },
            {
              title: "Create a Welcome Message",
              instructions:
                "Use a variable and template literal to create a welcome message.",
              starterCode:
                'const name = "Developer";\n\n// Create the message.',
              solution:
                'const name = "Developer";\nconst message = `Welcome, ${name}!`;\nconsole.log(message);',
              checks: [
                { type: "contains", value: "message" },
                { type: "contains", value: "${name}" },
              ],
            },
            {
              title: "Calculate a Total",
              instructions:
                "Store two prices and calculate their total.",
              starterCode:
                "const price1 = 500;\nconst price2 = 750;\n\n// Calculate total.",
              solution:
                "const price1 = 500;\nconst price2 = 750;\nconst total = price1 + price2;\nconsole.log(total);",
              checks: [
                { type: "contains", value: "total" },
                { type: "contains", value: "+" },
              ],
            },
            {
              title: "Create a User Profile",
              instructions:
                "Store a user's name, age, and city and display them.",
              starterCode:
                'const name = "Rahul";\nconst age = 21;\nconst city = "Hyderabad";\n\n// Display the profile.',
              solution:
                'const name = "Rahul";\nconst age = 21;\nconst city = "Hyderabad";\n\nconsole.log(`Name: ${name}`);\nconsole.log(`Age: ${age}`);\nconsole.log(`City: ${city}`);',
              checks: [
                { type: "contains", value: "Name" },
                { type: "contains", value: "City" },
              ],
            },
            {
              title: "Build a Calculator",
              instructions:
                "Calculate the sum, difference, product, and division of two numbers.",
              starterCode:
                "const a = 20;\nconst b = 5;\n\n// Calculate the results.",
              solution:
                "const a = 20;\nconst b = 5;\n\nconsole.log(a + b);\nconsole.log(a - b);\nconsole.log(a * b);\nconsole.log(a / b);",
              checks: [
                { type: "contains", value: "+" },
                { type: "contains", value: "*" },
                { type: "contains", value: "/" },
              ],
            },
            {
              title: "Create a Developer Summary",
              instructions:
                "Create a developer summary using variables and a template literal.",
              starterCode:
                'const name = "Developer";\nconst skill = "JavaScript";\n\n// Build the summary.',
              solution:
                'const name = "Developer";\nconst skill = "JavaScript";\nconst summary = `${name} is learning ${skill}.`;\nconsole.log(summary);',
              checks: [
                { type: "contains", value: "summary" },
                { type: "contains", value: "${skill}" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is JavaScript?",
              answer: "A programming language used for logic and interactive application behavior.",
            },
            {
              question: "Where can JavaScript run?",
              answer: "In browsers and server-side environments such as Node.js.",
            },
            {
              question: "What does console.log() do?",
              answer: "It prints a value or message to the console.",
            },
            {
              question: "Is JavaScript case-sensitive?",
              answer: "Yes, JavaScript identifiers are case-sensitive.",
            },
            {
              question: "What is a variable?",
              answer: "A named binding used to store or reference a value.",
            },
            {
              question: "Why is JavaScript important for React?",
              answer: "React uses JavaScript for components, state, events, and application logic.",
            },
          ],
        }),

        makeTopic({
          id: "variables-constants-scope",
          title: "Variables, Constants & Scope",
          description:
            "Learn let, const, variable reassignment, block scope, and basic scope behavior.",

          explanation:
            "Variables allow programs to store values. Modern JavaScript primarily uses `let` and `const`. These declarations provide block scope and make variable behavior easier to reason about.",

          why:
            "Applications constantly store names, prices, API responses, flags, counters, and configuration values.",

          how:
            "A declaration creates a binding. `let` allows reassignment, while `const` prevents reassignment of the binding. Variables declared inside a block are generally available only within that block.",

          syntax:
            'const name = "Rahul";\nlet score = 80;\nscore = 90;',

          syntaxExplanation:
            "`const` is used when the binding should not be reassigned. `let` is used when the value needs to change. Both are block-scoped.",

          examples:
            'let status = "offline";\n\nif (true) {\n  let status = "online";\n  console.log(status);\n}\n\nconsole.log(status);',

          when:
            "Use `const` by default and `let` when reassignment is required. Scope variables as narrowly as possible.",

          mistakes:
            "Avoid unnecessary `var`, attempting to reassign `const`, and declaring variables in a wider scope than necessary.",

          realWorld:
            "Variables and scope are used throughout React state logic, event handlers, API processing, form handling, and backend services.",

          practicals: [
            {
              title: "Create Constants",
              instructions:
                "Create constants for a user's name and role.",
              starterCode:
                'const name = "";\nconst role = "";',
              solution:
                'const name = "Rahul";\nconst role = "Developer";\nconsole.log(name, role);',
              checks: [
                { type: "contains", value: "const name" },
                { type: "contains", value: "const role" },
              ],
            },
            {
              title: "Update a let Variable",
              instructions:
                "Create a status variable using let and change it to online.",
              starterCode:
                'let status = "offline";\n\n// Update status.',
              solution:
                'let status = "offline";\nstatus = "online";\nconsole.log(status);',
              checks: [
                { type: "contains", value: "let status" },
                { type: "contains", value: 'status = "online"' },
              ],
            },
            {
              title: "Create a Counter",
              instructions:
                "Create a counter using let and increase it twice.",
              starterCode:
                "let count = 0;\n\n// Increase count.",
              solution:
                "let count = 0;\ncount += 1;\ncount += 1;\nconsole.log(count);",
              checks: [
                { type: "contains", value: "let count" },
                { type: "contains", value: "+=" },
              ],
            },
            {
              title: "Use Block Scope",
              instructions:
                "Create a variable inside an if block and print it there.",
              starterCode:
                "if (true) {\n  // Create a block variable.\n}",
              solution:
                'if (true) {\n  const message = "Inside block";\n  console.log(message);\n}',
              checks: [
                { type: "contains", value: "const message" },
                { type: "contains", value: "console.log" },
              ],
            },
            {
              title: "Create Application Settings",
              instructions:
                "Create constants for application name and version.",
              starterCode:
                'const appName = "";\nconst version = "";',
              solution:
                'const appName = "DevFolio-AI";\nconst version = "1.0.0";\nconsole.log(appName, version);',
              checks: [
                { type: "contains", value: "appName" },
                { type: "contains", value: "version" },
              ],
            },
            {
              title: "Track Login State",
              instructions:
                "Use a let variable to represent and update login state.",
              starterCode:
                "let loggedIn = false;\n\n// Update the state.",
              solution:
                "let loggedIn = false;\nloggedIn = true;\nconsole.log(loggedIn);",
              checks: [
                { type: "contains", value: "loggedIn" },
                { type: "contains", value: "= true" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does const prevent?",
              answer: "It prevents reassignment of the variable binding.",
            },
            {
              question: "Can let be reassigned?",
              answer: "Yes, let variables can be reassigned.",
            },
            {
              question: "What is block scope?",
              answer: "Visibility of a variable limited to its enclosing block.",
            },
            {
              question: "Which is preferred over var?",
              answer: "Use let or const in modern JavaScript.",
            },
            {
              question: "When should const be used?",
              answer: "When the binding does not need reassignment.",
            },
            {
              question: "Why is scope important?",
              answer: "It controls where variables are accessible and reduces accidental conflicts.",
            },
          ],
        }),

        makeTopic({
          id: "data-types-type-conversion",
          title: "Data Types & Type Conversion",
          description:
            "Understand primitive values, objects, typeof, conversion, and common type coercion behavior.",

          explanation:
            "JavaScript values have types such as string, number, boolean, undefined, null, bigint, symbol, and object. JavaScript is dynamically typed, so variables are not permanently tied to one type.",

          why:
            "Correctly understanding types is essential when processing forms, API responses, calculations, and user input.",

          how:
            "JavaScript determines the type of a value at runtime. Developers can explicitly convert values using functions such as Number, String, and Boolean.",

          syntax:
            'const ageText = "21";\nconst age = Number(ageText);\nconsole.log(typeof age);',

          syntaxExplanation:
            "`Number()` converts a compatible value to a number. `typeof` returns a string describing the runtime type of a value.",

          examples:
            'const quantity = "5";\nconst numericQuantity = Number(quantity);\nconst label = String(numericQuantity);',

          when:
            "Use explicit conversion when receiving user input, query parameters, form values, or external API data.",

          mistakes:
            "Common mistakes include assuming form input is numeric, confusing null and undefined, and relying unnecessarily on implicit coercion.",

          realWorld:
            "Type conversion is common in registration forms, shopping carts, URL parameters, API payloads, analytics, and validation.",

          practicals: [
            {
              title: "Inspect Value Types",
              instructions:
                "Use typeof to inspect a string, number, boolean, and array.",
              starterCode:
                'const name = "Rahul";\nconst age = 21;\nconst active = true;\nconst skills = ["JS"];\n\n// Print their types.',
              solution:
                'const name = "Rahul";\nconst age = 21;\nconst active = true;\nconst skills = ["JS"];\n\nconsole.log(typeof name);\nconsole.log(typeof age);\nconsole.log(typeof active);\nconsole.log(typeof skills);',
              checks: [
                { type: "contains", value: "typeof" },
                { type: "contains", value: "console.log" },
              ],
            },
            {
              title: "Convert Text to Number",
              instructions:
                "Convert a string containing a number into a numeric value.",
              starterCode:
                'const priceText = "1500";\n\n// Convert it.',
              solution:
                'const priceText = "1500";\nconst price = Number(priceText);\nconsole.log(price);',
              checks: [
                { type: "contains", value: "Number(" },
                { type: "contains", value: "price" },
              ],
            },
            {
              title: "Convert Number to String",
              instructions:
                "Convert a numeric ID into a string.",
              starterCode:
                "const id = 1024;\n\n// Convert it to a string.",
              solution:
                "const id = 1024;\nconst idText = String(id);\nconsole.log(idText);",
              checks: [
                { type: "contains", value: "String(" },
                { type: "contains", value: "idText" },
              ],
            },
            {
              title: "Check Boolean State",
              instructions:
                "Create a boolean login state and inspect its type.",
              starterCode:
                "const loggedIn = true;\n\n// Check the type.",
              solution:
                'const loggedIn = true;\nconsole.log(typeof loggedIn);',
              checks: [
                { type: "contains", value: "boolean" },
                { type: "contains", value: "typeof" },
              ],
            },
            {
              title: "Calculate Quantity",
              instructions:
                "Convert a quantity received as text and multiply it by a price.",
              starterCode:
                'const quantityText = "3";\nconst price = 500;\n\n// Calculate total.',
              solution:
                'const quantityText = "3";\nconst price = 500;\nconst quantity = Number(quantityText);\nconst total = quantity * price;\nconsole.log(total);',
              checks: [
                { type: "contains", value: "Number(" },
                { type: "contains", value: "total" },
              ],
            },
            {
              title: "Compare Null and Undefined",
              instructions:
                "Create null and undefined values and inspect their types.",
              starterCode:
                "const emptyValue = null;\nlet missingValue;\n\n// Inspect both.",
              solution:
                "const emptyValue = null;\nlet missingValue;\n\nconsole.log(typeof emptyValue);\nconsole.log(typeof missingValue);",
              checks: [
                { type: "contains", value: "emptyValue" },
                { type: "contains", value: "missingValue" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "Is JavaScript dynamically typed?",
              answer: "Yes, values have types determined at runtime.",
            },
            {
              question: "What does typeof return?",
              answer: "A string describing the type of a value.",
            },
            {
              question: "How do you convert text to a number?",
              answer: "Use Number(value) or another appropriate numeric conversion.",
            },
            {
              question: "What type is true?",
              answer: "Boolean.",
            },
            {
              question: "What type is an array according to typeof?",
              answer: "Object.",
            },
            {
              question: "Why use explicit conversion?",
              answer: "It makes the intended data type clear and avoids unexpected coercion.",
            },
          ],
        }),

        makeTopic({
          id: "operators-expressions",
          title: "Operators & Expressions",
          description:
            "Learn arithmetic, comparison, logical, assignment, and other JavaScript operators.",

          explanation:
            "Operators perform operations on values. JavaScript provides arithmetic, comparison, logical, assignment, unary, and conditional operators.",

          why:
            "Applications use operators for calculations, validation, permissions, filtering, state changes, and business rules.",

          how:
            "JavaScript evaluates expressions by applying operators to operands according to operator rules and precedence.",

          syntax:
            "const total = price * quantity;\nconst valid = age >= 18;\nconst allowed = loggedIn && hasPermission;",

          syntaxExplanation:
            "Arithmetic operators calculate values, comparison operators normally produce booleans, logical operators combine conditions, and assignment operators update variables.",

          examples:
            "const discountAmount = price * (discount / 100);\nconst finalPrice = price - discountAmount;",

          when:
            "Use operators throughout application logic for calculations, comparisons, validation, conditions, and state updates.",

          mistakes:
            "Avoid confusing = with ===, relying on unexpected coercion, and writing complicated logical expressions that are difficult to understand.",

          realWorld:
            "Operators are used in payment calculations, authentication, permissions, shopping carts, dashboards, analytics, and form validation.",

          practicals: [
            {
              title: "Calculate Shopping Total",
              instructions: "Calculate total price from price and quantity.",
              starterCode:
                "const price = 500;\nconst quantity = 3;\n\n// Calculate total.",
              solution:
                "const price = 500;\nconst quantity = 3;\nconst total = price * quantity;\nconsole.log(total);",
              checks: [
                { type: "contains", value: "*" },
                { type: "contains", value: "total" },
              ],
            },
            {
              title: "Check Voting Eligibility",
              instructions: "Check whether age is at least 18.",
              starterCode:
                "const age = 21;\n\n// Create eligibility condition.",
              solution:
                "const age = 21;\nconst eligible = age >= 18;\nconsole.log(eligible);",
              checks: [
                { type: "contains", value: ">=" },
                { type: "contains", value: "eligible" },
              ],
            },
            {
              title: "Check Protected Access",
              instructions:
                "Allow access only when the user is logged in and authorized.",
              starterCode:
                "const loggedIn = true;\nconst authorized = true;\n\n// Create the access condition.",
              solution:
                "const loggedIn = true;\nconst authorized = true;\nconst canAccess = loggedIn && authorized;\nconsole.log(canAccess);",
              checks: [
                { type: "contains", value: "&&" },
                { type: "contains", value: "canAccess" },
              ],
            },
            {
              title: "Use Strict Equality",
              instructions:
                "Compare two numeric scores using strict equality.",
              starterCode:
                "const score = 80;\nconst required = 80;\n\n// Compare them.",
              solution:
                "const score = 80;\nconst required = 80;\nconst passed = score === required;\nconsole.log(passed);",
              checks: [
                { type: "contains", value: "===" },
                { type: "contains", value: "passed" },
              ],
            },
            {
              title: "Update a Counter",
              instructions:
                "Increase a counter three times using +=.",
              starterCode:
                "let count = 0;\n\n// Increase count.",
              solution:
                "let count = 0;\ncount += 1;\ncount += 1;\ncount += 1;\nconsole.log(count);",
              checks: [
                { type: "contains", value: "+=" },
                { type: "contains", value: "count" },
              ],
            },
            {
              title: "Calculate Discount",
              instructions:
                "Calculate the final price after applying a percentage discount.",
              starterCode:
                "const price = 2000;\nconst discount = 10;\n\n// Calculate final price.",
              solution:
                "const price = 2000;\nconst discount = 10;\nconst discountAmount = price * (discount / 100);\nconst finalPrice = price - discountAmount;\nconsole.log(finalPrice);",
              checks: [
                { type: "contains", value: "discountAmount" },
                { type: "contains", value: "finalPrice" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does === mean?",
              answer: "Strict equality comparison without type coercion.",
            },
            {
              question: "What does && mean?",
              answer: "Both operands must be truthy for the result to be truthy.",
            },
            {
              question: "What does || mean?",
              answer: "The result is truthy when at least one operand is truthy.",
            },
            {
              question: "What does += do?",
              answer: "Adds a value and assigns the result back to the variable.",
            },
            {
              question: "What does % return?",
              answer: "The remainder of a division.",
            },
            {
              question: "What do comparisons normally return?",
              answer: "A boolean value.",
            },
          ],
        }),

        makeTopic({
          id: "conditional-statements",
          title: "Conditional Statements",
          description:
            "Learn if, else if, else, switch, and ternary expressions for application decision-making.",

          explanation:
            "Conditional statements allow programs to execute different code depending on whether conditions are true or false.",

          why:
            "Applications need decisions for authentication, validation, permissions, stock availability, user roles, and UI states.",

          how:
            "JavaScript evaluates a condition. If it is truthy, one block runs. Otherwise another condition or fallback block can execute.",

          syntax:
            'if (age >= 18) {\n  console.log("Eligible");\n} else {\n  console.log("Not eligible");\n}',

          syntaxExplanation:
            "The condition is placed inside parentheses. Braces define the code controlled by that condition. `else` provides the alternative path.",

          examples:
            'const role = "developer";\n\nif (role === "admin") {\n  console.log("Admin");\n} else {\n  console.log("User");\n}',

          when:
            "Use conditions whenever application behavior depends on state, data, permissions, validation, or business rules.",

          mistakes:
            "Avoid assignment instead of comparison, unnecessary nesting, incomplete cases, and overly complicated boolean conditions.",

          realWorld:
            "Conditional logic appears in login systems, payment workflows, dashboards, shopping applications, forms, and role-based access.",

          practicals: [
            {
              title: "Check Age",
              instructions:
                "Display whether a person is eligible based on age.",
              starterCode:
                "const age = 20;\n\n// Add the condition.",
              solution:
                'const age = 20;\n\nif (age >= 18) {\n  console.log("Eligible");\n} else {\n  console.log("Not eligible");\n}',
              checks: [
                { type: "contains", value: "if" },
                { type: "contains", value: ">=" },
              ],
            },
            {
              title: "Create a Grade Checker",
              instructions:
                "Display grades based on a student's score.",
              starterCode:
                "const score = 85;\n\n// Add grade conditions.",
              solution:
                'const score = 85;\n\nif (score >= 90) {\n  console.log("A");\n} else if (score >= 75) {\n  console.log("B");\n} else if (score >= 60) {\n  console.log("C");\n} else {\n  console.log("Needs improvement");\n}',
              checks: [
                { type: "contains", value: "else if" },
                { type: "contains", value: "score" },
              ],
            },
            {
              title: "Check Login State",
              instructions:
                "Display a message based on login state.",
              starterCode:
                "const loggedIn = true;\n\n// Add the condition.",
              solution:
                'const loggedIn = true;\n\nif (loggedIn) {\n  console.log("Welcome back");\n} else {\n  console.log("Please log in");\n}',
              checks: [
                { type: "contains", value: "loggedIn" },
                { type: "contains", value: "else" },
              ],
            },
            {
              title: "Use a Ternary",
              instructions:
                "Create an access message using the ternary operator.",
              starterCode:
                "const isAdmin = true;\n\n// Create the message.",
              solution:
                'const isAdmin = true;\nconst message = isAdmin ? "Access granted" : "Access denied";\nconsole.log(message);',
              checks: [
                { type: "contains", value: "?" },
                { type: "contains", value: ":" },
              ],
            },
            {
              title: "Check Product Stock",
              instructions:
                "Display whether a product is in stock.",
              starterCode:
                "const stock = 5;\n\n// Check stock.",
              solution:
                'const stock = 5;\n\nif (stock > 0) {\n  console.log("In stock");\n} else {\n  console.log("Out of stock");\n}',
              checks: [
                { type: "contains", value: "stock" },
                { type: "contains", value: ">" },
              ],
            },
            {
              title: "Role-Based Message",
              instructions:
                "Display different messages for admin, developer, and other users.",
              starterCode:
                'const role = "developer";\n\n// Add role conditions.',
              solution:
                'const role = "developer";\n\nif (role === "admin") {\n  console.log("Admin dashboard");\n} else if (role === "developer") {\n  console.log("Developer dashboard");\n} else {\n  console.log("User dashboard");\n}',
              checks: [
                { type: "contains", value: 'role === "admin"' },
                { type: "contains", value: 'role === "developer"' },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does if do?",
              answer: "It executes code when a condition is truthy.",
            },
            {
              question: "What does else do?",
              answer: "It provides a fallback when the previous condition is false.",
            },
            {
              question: "When is else if useful?",
              answer: "When multiple conditions need to be checked in sequence.",
            },
            {
              question: "What is a ternary?",
              answer: "A compact conditional expression using ? and :.",
            },
            {
              question: "Why use switch?",
              answer: "It can clearly handle multiple cases for one expression.",
            },
            {
              question: "What should conditions avoid?",
              answer: "Unnecessary nesting and unclear business logic.",
            },
          ],
        }),

        makeTopic({
          id: "loops",
          title: "Loops & Iteration",
          description:
            "Learn for, while, for...of, and practical iteration patterns.",

          explanation:
            "Loops repeat operations over ranges or collections. JavaScript supports traditional loops and iterable-based loops such as for...of.",

          why:
            "Applications process lists of products, users, messages, transactions, API records, and other collections.",

          how:
            "A loop repeatedly executes its body until its condition becomes false or an iterable has been exhausted.",

          syntax:
            "for (let i = 0; i < 5; i++) {\n  console.log(i);\n}",

          syntaxExplanation:
            "A for loop normally contains initialization, a condition, and an update expression. The body executes while the condition remains true.",

          examples:
            'const skills = ["HTML", "CSS", "JavaScript", "React"];\n\nfor (const skill of skills) {\n  console.log(skill);\n}',

          when:
            "Use loops when repeated processing is required. Use array methods when they express the operation more clearly.",

          mistakes:
            "Avoid infinite loops, incorrect termination conditions, unnecessary nested loops, and unexpected collection mutation.",

          realWorld:
            "Iteration is used for API processing, dashboards, product lists, reporting, data transformation, and search results.",

          practicals: [
            {
              title: "Print Numbers",
              instructions:
                "Print numbers from 1 to 10 using a for loop.",
              starterCode:
                "// Create the loop.",
              solution:
                "for (let i = 1; i <= 10; i++) {\n  console.log(i);\n}",
              checks: [
                { type: "contains", value: "for" },
                { type: "contains", value: "i++" },
              ],
            },
            {
              title: "Calculate Sum",
              instructions:
                "Calculate the sum from 1 to 100.",
              starterCode:
                "let sum = 0;\n\n// Add numbers.",
              solution:
                "let sum = 0;\n\nfor (let i = 1; i <= 100; i++) {\n  sum += i;\n}\n\nconsole.log(sum);",
              checks: [
                { type: "contains", value: "sum +=" },
                { type: "contains", value: "i <= 100" },
              ],
            },
            {
              title: "Iterate Skills",
              instructions:
                "Use for...of to print every skill.",
              starterCode:
                'const skills = ["HTML", "CSS", "JavaScript", "React"];\n\n// Iterate skills.',
              solution:
                'const skills = ["HTML", "CSS", "JavaScript", "React"];\n\nfor (const skill of skills) {\n  console.log(skill);\n}',
              checks: [
                { type: "contains", value: "for (const skill of skills)" },
                { type: "contains", value: "console.log(skill)" },
              ],
            },
            {
              title: "Print Even Numbers",
              instructions:
                "Print even numbers from 1 to 20.",
              starterCode:
                "// Print even numbers.",
              solution:
                "for (let i = 1; i <= 20; i++) {\n  if (i % 2 === 0) {\n    console.log(i);\n  }\n}",
              checks: [
                { type: "contains", value: "%" },
                { type: "contains", value: "=== 0" },
              ],
            },
            {
              title: "Calculate Product Total",
              instructions:
                "Loop through prices and calculate the total.",
              starterCode:
                "const prices = [100, 250, 300, 150];\nlet total = 0;\n\n// Calculate total.",
              solution:
                "const prices = [100, 250, 300, 150];\nlet total = 0;\n\nfor (const price of prices) {\n  total += price;\n}\n\nconsole.log(total);",
              checks: [
                { type: "contains", value: "for (const price of prices)" },
                { type: "contains", value: "total +=" },
              ],
            },
            {
              title: "Search a List",
              instructions:
                "Search an array and report when JavaScript is found.",
              starterCode:
                'const skills = ["HTML", "CSS", "JavaScript", "React"];\n\n// Search the list.',
              solution:
                'const skills = ["HTML", "CSS", "JavaScript", "React"];\n\nfor (const skill of skills) {\n  if (skill === "JavaScript") {\n    console.log("JavaScript found");\n  }\n}',
              checks: [
                { type: "contains", value: 'skill === "JavaScript"' },
                { type: "contains", value: "JavaScript found" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "Why are loops used?",
              answer: "To repeat operations over ranges or collections.",
            },
            {
              question: "What does i++ do?",
              answer: "It increases i by one.",
            },
            {
              question: "What is for...of useful for?",
              answer: "Iterating directly over values in an iterable.",
            },
            {
              question: "What causes infinite loops?",
              answer: "A condition that never becomes false or incorrect updates.",
            },
            {
              question: "What does % return?",
              answer: "The remainder of division.",
            },
            {
              question: "Why keep loops clear?",
              answer: "Clear iteration is easier to understand, debug, and maintain.",
            },
          ],
        }),

        makeTopic({
          id: "functions",
          title: "Functions",
          description:
            "Learn reusable functions, parameters, arguments, return values, and arrow functions.",

          explanation:
            "Functions are reusable blocks of code designed to perform specific tasks. They can accept parameters and return values.",

          why:
            "Functions reduce duplication and make application logic easier to organize, test, reuse, and maintain.",

          how:
            "When a function is called, JavaScript creates an execution context, passes arguments into parameters, executes the body, and optionally returns a value.",

          syntax:
            "function add(a, b) {\n  return a + b;\n}\n\nconst result = add(10, 20);",

          syntaxExplanation:
            "`function` defines the function, parameters receive inputs, and `return` sends a result back to the caller.",

          examples:
            "function calculateTotal(price, quantity) {\n  return price * quantity;\n}",

          when:
            "Use functions for calculations, validation, API processing, event handlers, utilities, and reusable application logic.",

          mistakes:
            "Avoid functions that perform unrelated tasks, missing return statements, unclear parameters, and unnecessary side effects.",

          realWorld:
            "Functions are fundamental to JavaScript applications and are also used to define React components and event handlers.",

          practicals: [
            {
              title: "Addition Function",
              instructions:
                "Create a function that returns the sum of two numbers.",
              starterCode:
                "// Create an add function.",
              solution:
                "function add(a, b) {\n  return a + b;\n}\n\nconsole.log(add(10, 20));",
              checks: [
                { type: "contains", value: "function add" },
                { type: "contains", value: "return" },
              ],
            },
            {
              title: "Greeting Function",
              instructions:
                "Create a function that accepts a name and returns a greeting.",
              starterCode:
                "function greet(name) {\n  // Return greeting.\n}",
              solution:
                'function greet(name) {\n  return `Hello, ${name}!`;\n}\n\nconsole.log(greet("Rahul"));',
              checks: [
                { type: "contains", value: "return" },
                { type: "contains", value: "greet" },
              ],
            },
            {
              title: "Tax Calculator",
              instructions:
                "Create a function that calculates 10% tax.",
              starterCode:
                "// Create calculateTax.",
              solution:
                "function calculateTax(price) {\n  return price * 0.1;\n}\n\nconsole.log(calculateTax(1000));",
              checks: [
                { type: "contains", value: "calculateTax" },
                { type: "contains", value: "price * 0.1" },
              ],
            },
            {
              title: "Arrow Function",
              instructions:
                "Create an arrow function that doubles a number.",
              starterCode:
                "const double = (number) => {\n  // Return result.\n};",
              solution:
                "const double = (number) => {\n  return number * 2;\n};\n\nconsole.log(double(5));",
              checks: [
                { type: "contains", value: "=>" },
                { type: "contains", value: "number * 2" },
              ],
            },
            {
              title: "Login Validator",
              instructions:
                "Return true only when username and password are provided.",
              starterCode:
                "function validateLogin(username, password) {\n  // Add validation.\n}",
              solution:
                'function validateLogin(username, password) {\n  return username !== "" && password !== "";\n}\n\nconsole.log(validateLogin("rahul", "secret"));',
              checks: [
                { type: "contains", value: "validateLogin" },
                { type: "contains", value: "&&" },
              ],
            },
            {
              title: "Reusable Price Function",
              instructions:
                "Create a reusable function that calculates price times quantity.",
              starterCode:
                "function calculateTotal(price, quantity) {\n  // Calculate total.\n}",
              solution:
                "function calculateTotal(price, quantity) {\n  return price * quantity;\n}\n\nconsole.log(calculateTotal(500, 3));",
              checks: [
                { type: "contains", value: "calculateTotal" },
                { type: "contains", value: "price * quantity" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is a function?",
              answer: "A reusable block of code that performs a task.",
            },
            {
              question: "What is a parameter?",
              answer: "A named input defined by a function.",
            },
            {
              question: "What is an argument?",
              answer: "A value passed to a function call.",
            },
            {
              question: "What does return do?",
              answer: "It sends a value back to the caller.",
            },
            {
              question: "What is an arrow function?",
              answer: "A concise function syntax using the => operator.",
            },
            {
              question: "Why use reusable functions?",
              answer: "They reduce duplication and improve maintainability and testing.",
            },
          ],
        }),

        makeTopic({
          id: "arrays-objects",
          title: "Arrays & Objects",
          description:
            "Learn how JavaScript represents collections and structured application data.",

          explanation:
            "Arrays represent ordered collections while objects represent structured data using named properties. Together they form the foundation of most JavaScript data processing.",

          why:
            "Applications process users, products, orders, skills, API responses, and other structured collections.",

          how:
            "Arrays use numeric indexes, while objects use property keys. Both can contain primitives, arrays, objects, and functions.",

          syntax:
            'const skills = ["HTML", "CSS", "JavaScript"];\n\nconst user = {\n  name: "Rahul",\n  role: "Developer"\n};',

          syntaxExplanation:
            "Square brackets create arrays. Curly braces create objects. Array elements are accessed by indexes and object properties by keys.",

          examples:
            'const products = [\n  { name: "Laptop", price: 60000 },\n  { name: "Mouse", price: 1000 }\n];',

          when:
            "Use arrays for ordered collections and objects for entities with named properties. They are used heavily in API responses and React state.",

          mistakes:
            "Common mistakes include wrong array indexes, incorrect property names, accidental mutation, and assuming data exists without checking.",

          realWorld:
            "User records, product catalogs, API responses, navigation menus, shopping carts, and React component data commonly use arrays and objects.",

          practicals: [
            {
              title: "Create a Skills Array",
              instructions:
                "Create an array with four skills and print the first item.",
              starterCode:
                "const skills = [];\n\n// Add skills.",
              solution:
                'const skills = ["HTML", "CSS", "JavaScript", "React"];\nconsole.log(skills[0]);',
              checks: [
                { type: "contains", value: "JavaScript" },
                { type: "contains", value: "skills[0]" },
              ],
            },
            {
              title: "Add an Array Item",
              instructions:
                "Use push to add JavaScript to a skills array.",
              starterCode:
                'const skills = ["HTML", "CSS"];\n\n// Add JavaScript.',
              solution:
                'const skills = ["HTML", "CSS"];\nskills.push("JavaScript");\nconsole.log(skills);',
              checks: [
                { type: "contains", value: "push" },
                { type: "contains", value: "JavaScript" },
              ],
            },
            {
              title: "Create a User Object",
              instructions:
                "Create an object containing name, age, and role.",
              starterCode:
                "const user = {\n  // Add properties.\n};",
              solution:
                'const user = {\n  name: "Rahul",\n  age: 21,\n  role: "Developer"\n};\nconsole.log(user);',
              checks: [
                { type: "contains", value: "name" },
                { type: "contains", value: "role" },
              ],
            },
            {
              title: "Update an Object",
              instructions:
                "Change a user's role to Full Stack Developer.",
              starterCode:
                'const user = { name: "Rahul", role: "Developer" };\n\n// Update role.',
              solution:
                'const user = { name: "Rahul", role: "Developer" };\nuser.role = "Full Stack Developer";\nconsole.log(user);',
              checks: [
                { type: "contains", value: "user.role" },
                { type: "contains", value: "Full Stack Developer" },
              ],
            },
            {
              title: "Create a Product",
              instructions:
                "Create a product object with name, price, category, and stock.",
              starterCode:
                "const product = {\n  // Add properties.\n};",
              solution:
                'const product = {\n  name: "Laptop",\n  price: 60000,\n  category: "Electronics",\n  stock: 10\n};\nconsole.log(product);',
              checks: [
                { type: "contains", value: "price" },
                { type: "contains", value: "stock" },
              ],
            },
            {
              title: "Create Nested Data",
              instructions:
                "Create a user object with a nested address object.",
              starterCode:
                "const user = {\n  name: \"Rahul\",\n  address: {\n    // Add city and state.\n  }\n};",
              solution:
                'const user = {\n  name: "Rahul",\n  address: {\n    city: "Hyderabad",\n    state: "Telangana"\n  }\n};\nconsole.log(user.address.city);',
              checks: [
                { type: "contains", value: "address" },
                { type: "contains", value: "user.address.city" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is an array?",
              answer: "An ordered collection of values.",
            },
            {
              question: "What index does an array start at?",
              answer: "Zero.",
            },
            {
              question: "What is an object?",
              answer: "A collection of named properties and values.",
            },
            {
              question: "What does push do?",
              answer: "It adds an element to the end of an array.",
            },
            {
              question: "How do you access an object property?",
              answer: "Using dot notation or bracket notation.",
            },
            {
              question: "What is nested data?",
              answer: "Data structures containing arrays or objects inside other structures.",
            },
          ],
        }),
      ],
    },

    {
      id: "core",
      name: "Core",
      description:
        "Work confidently with modern JavaScript syntax, browser APIs, the DOM, events, and forms.",

      topics: [
        makeTopic({
          id: "string-number-methods",
          title: "String & Number Methods",
          description:
            "Work with common string and number methods used in application data processing.",

          explanation:
            "JavaScript provides built-in methods for manipulating strings and working with numbers. These methods make common data-processing tasks concise and readable.",

          why:
            "Applications constantly format names, search text, validate input, calculate values, and prepare data for display.",

          how:
            "Methods are called on values or wrapper objects. String methods return transformed or searched text, while number utilities perform numeric operations.",

          syntax:
            'const name = "Rahul";\nconsole.log(name.toUpperCase());\nconsole.log("100".includes("10"));',

          syntaxExplanation:
            "Methods such as toUpperCase, toLowerCase, includes, trim, slice, and replace operate on strings. Number utilities such as Number.isInteger help validate numeric values.",

          examples:
            'const email = "  RAHUL@EXAMPLE.COM  ";\nconst normalized = email.trim().toLowerCase();\nconsole.log(normalized);',

          when:
            "Use these methods for search, validation, normalization, formatting, and preparing values before storing or sending them.",

          mistakes:
            "Avoid forgetting that many string methods return new strings instead of modifying the original string.",

          realWorld:
            "Login forms, search boxes, email validation, product filtering, user profiles, and reporting systems rely heavily on string and number methods.",

          practicals: [
            {
              title: "Normalize a Name",
              instructions: "Trim a name and convert it to lowercase.",
              starterCode:
                'const name = "  RAHUL  ";\n\n// Normalize it.',
              solution:
                'const name = "  RAHUL  ";\nconst normalized = name.trim().toLowerCase();\nconsole.log(normalized);',
              checks: [
                { type: "contains", value: "trim" },
                { type: "contains", value: "toLowerCase" },
              ],
            },
            {
              title: "Convert to Uppercase",
              instructions: "Convert a product name to uppercase.",
              starterCode:
                'const product = "Laptop";\n\n// Convert it.',
              solution:
                'const product = "Laptop";\nconsole.log(product.toUpperCase());',
              checks: [
                { type: "contains", value: "toUpperCase" },
              ],
            },
            {
              title: "Search an Email",
              instructions:
                "Check whether an email contains the @ character.",
              starterCode:
                'const email = "rahul@example.com";\n\n// Validate the email.',
              solution:
                'const email = "rahul@example.com";\nconst valid = email.includes("@");\nconsole.log(valid);',
              checks: [
                { type: "contains", value: "includes" },
                { type: "contains", value: "valid" },
              ],
            },
            {
              title: "Extract a Username",
              instructions:
                "Extract the first five characters from a username.",
              starterCode:
                'const username = "rahulreddy";\n\n// Extract characters.',
              solution:
                'const username = "rahulreddy";\nconst shortName = username.slice(0, 5);\nconsole.log(shortName);',
              checks: [
                { type: "contains", value: "slice" },
                { type: "contains", value: "shortName" },
              ],
            },
            {
              title: "Round a Price",
              instructions:
                "Round a decimal price using Math.round.",
              starterCode:
                "const price = 999.75;\n\n// Round the price.",
              solution:
                "const price = 999.75;\nconst rounded = Math.round(price);\nconsole.log(rounded);",
              checks: [
                { type: "contains", value: "Math.round" },
                { type: "contains", value: "rounded" },
              ],
            },
            {
              title: "Check an Integer",
              instructions:
                "Use Number.isInteger to check a quantity.",
              starterCode:
                "const quantity = 5;\n\n// Check whether it is an integer.",
              solution:
                "const quantity = 5;\nconst valid = Number.isInteger(quantity);\nconsole.log(valid);",
              checks: [
                { type: "contains", value: "Number.isInteger" },
                { type: "contains", value: "valid" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does trim do?",
              answer: "It removes whitespace from the beginning and end of a string.",
            },
            {
              question: "What does includes do?",
              answer: "It checks whether a string contains a value.",
            },
            {
              question: "What does slice do?",
              answer: "It extracts part of a string or array.",
            },
            {
              question: "What does toUpperCase do?",
              answer: "It returns an uppercase version of a string.",
            },
            {
              question: "What does Math.round do?",
              answer: "It rounds a number to the nearest integer.",
            },
            {
              question: "What does Number.isInteger check?",
              answer: "Whether a value is an integer.",
            },
          ],
        }),

        makeTopic({
          id: "array-methods",
          title: "Array Methods",
          description:
            "Master map, filter, find, reduce, some, every, and other practical array methods.",

          explanation:
            "Modern JavaScript provides expressive array methods for transforming, filtering, searching, and aggregating collections.",

          why:
            "These methods make data-processing logic shorter, clearer, and easier to compose than manual loops.",

          how:
            "Most array methods receive callback functions and process each element according to the operation they represent.",

          syntax:
            "const names = users.map(user => user.name);\nconst active = users.filter(user => user.active);",

          syntaxExplanation:
            "`map` creates a transformed array, `filter` keeps matching elements, `find` returns the first match, and `reduce` combines values into one result.",

          examples:
            "const prices = [100, 200, 300];\nconst doubled = prices.map(price => price * 2);",

          when:
            "Use array methods for API data transformation, filtering lists, calculating totals, searching records, and preparing React rendering data.",

          mistakes:
            "Do not use map when you only need side effects, forget that filter returns a new array, or assume find always returns a value.",

          realWorld:
            "Product filtering, dashboard metrics, user lists, search results, API transformation, and React list rendering commonly use array methods.",

          practicals: [
            {
              title: "Map Product Prices",
              instructions:
                "Create a new array containing prices increased by 10%.",
              starterCode:
                "const prices = [100, 200, 300];\n\n// Use map.",
              solution:
                "const prices = [100, 200, 300];\nconst updated = prices.map(price => price * 1.1);\nconsole.log(updated);",
              checks: [
                { type: "contains", value: "map" },
                { type: "contains", value: "1.1" },
              ],
            },
            {
              title: "Filter Active Users",
              instructions:
                "Keep only users whose active property is true.",
              starterCode:
                'const users = [\n  { name: "A", active: true },\n  { name: "B", active: false }\n];\n\n// Filter active users.',
              solution:
                'const users = [\n  { name: "A", active: true },\n  { name: "B", active: false }\n];\n\nconst activeUsers = users.filter(user => user.active);\nconsole.log(activeUsers);',
              checks: [
                { type: "contains", value: "filter" },
                { type: "contains", value: "activeUsers" },
              ],
            },
            {
              title: "Find a Product",
              instructions:
                "Find the product with id 2.",
              starterCode:
                'const products = [\n  { id: 1, name: "Laptop" },\n  { id: 2, name: "Mouse" }\n];\n\n// Find id 2.',
              solution:
                'const products = [\n  { id: 1, name: "Laptop" },\n  { id: 2, name: "Mouse" }\n];\n\nconst product = products.find(item => item.id === 2);\nconsole.log(product);',
              checks: [
                { type: "contains", value: "find" },
                { type: "contains", value: "item.id" },
              ],
            },
            {
              title: "Calculate Total with Reduce",
              instructions:
                "Use reduce to calculate the total of an array of prices.",
              starterCode:
                "const prices = [100, 200, 300];\n\n// Calculate total.",
              solution:
                "const prices = [100, 200, 300];\nconst total = prices.reduce((sum, price) => sum + price, 0);\nconsole.log(total);",
              checks: [
                { type: "contains", value: "reduce" },
                { type: "contains", value: "sum + price" },
              ],
            },
            {
              title: "Check Premium Users",
              instructions:
                "Use some to determine whether at least one premium user exists.",
              starterCode:
                "const users = [\n  { premium: false },\n  { premium: true }\n];\n\n// Check for premium users.",
              solution:
                "const users = [\n  { premium: false },\n  { premium: true }\n];\n\nconst hasPremium = users.some(user => user.premium);\nconsole.log(hasPremium);",
              checks: [
                { type: "contains", value: "some" },
                { type: "contains", value: "hasPremium" },
              ],
            },
            {
              title: "Check All Scores",
              instructions:
                "Use every to determine whether all scores are passing.",
              starterCode:
                "const scores = [75, 80, 90];\n\n// Check all scores.",
              solution:
                "const scores = [75, 80, 90];\nconst passed = scores.every(score => score >= 40);\nconsole.log(passed);",
              checks: [
                { type: "contains", value: "every" },
                { type: "contains", value: "score >= 40" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does map return?",
              answer: "A new array containing transformed elements.",
            },
            {
              question: "What does filter return?",
              answer: "A new array containing elements that pass a condition.",
            },
            {
              question: "What does find return?",
              answer: "The first matching element or undefined.",
            },
            {
              question: "What does reduce do?",
              answer: "It combines array values into an accumulated result.",
            },
            {
              question: "What does some check?",
              answer: "Whether at least one element satisfies a condition.",
            },
            {
              question: "What does every check?",
              answer: "Whether all elements satisfy a condition.",
            },
          ],
        }),

        makeTopic({
          id: "object-methods-destructuring",
          title: "Object Methods & Destructuring",
          description:
            "Work with object utilities, property extraction, and destructuring syntax.",

          explanation:
            "JavaScript provides object methods such as Object.keys, Object.values, and Object.entries. Destructuring provides a concise way to extract properties.",

          why:
            "Modern frontend code frequently receives objects from APIs and needs to extract or transform specific properties.",

          how:
            "Destructuring matches variable names to object properties. Object utility methods convert objects into arrays that can be processed.",

          syntax:
            'const user = { name: "Rahul", role: "Developer" };\nconst { name, role } = user;',

          syntaxExplanation:
            "The destructuring pattern extracts properties into local variables. The variable names normally match the object's property names.",

          examples:
            'const product = { name: "Laptop", price: 60000 };\nconst { name, price } = product;',

          when:
            "Use destructuring when working with function parameters, API responses, React props, state objects, and configuration objects.",

          mistakes:
            "Avoid destructuring nonexistent properties without defaults when a value is required, and avoid confusing object destructuring with array destructuring.",

          realWorld:
            "React components frequently destructure props, while API handlers and services destructure request and response objects.",

          practicals: [
            {
              title: "Destructure a User",
              instructions:
                "Extract name and role from a user object.",
              starterCode:
                'const user = { name: "Rahul", role: "Developer" };\n\n// Destructure.',
              solution:
                'const user = { name: "Rahul", role: "Developer" };\nconst { name, role } = user;\nconsole.log(name, role);',
              checks: [
                { type: "contains", value: "const { name, role }" },
              ],
            },
            {
              title: "Get Object Keys",
              instructions:
                "Print all keys of a product object.",
              starterCode:
                'const product = { name: "Laptop", price: 60000 };\n\n// Get keys.',
              solution:
                'const product = { name: "Laptop", price: 60000 };\nconsole.log(Object.keys(product));',
              checks: [
                { type: "contains", value: "Object.keys" },
              ],
            },
            {
              title: "Get Object Values",
              instructions:
                "Print all values of a configuration object.",
              starterCode:
                'const config = { theme: "dark", language: "en" };\n\n// Get values.',
              solution:
                'const config = { theme: "dark", language: "en" };\nconsole.log(Object.values(config));',
              checks: [
                { type: "contains", value: "Object.values" },
              ],
            },
            {
              title: "Destructure with Rename",
              instructions:
                "Extract a user's name into a variable called displayName.",
              starterCode:
                'const user = { name: "Rahul" };\n\n// Rename during destructuring.',
              solution:
                'const user = { name: "Rahul" };\nconst { name: displayName } = user;\nconsole.log(displayName);',
              checks: [
                { type: "contains", value: "displayName" },
                { type: "contains", value: "name:" },
              ],
            },
            {
              title: "Use a Default Value",
              instructions:
                "Destructure a missing theme property with a default value.",
              starterCode:
                'const settings = {};\n\n// Provide a default theme.',
              solution:
                'const settings = {};\nconst { theme = "light" } = settings;\nconsole.log(theme);',
              checks: [
                { type: "contains", value: 'theme = "light"' },
              ],
            },
            {
              title: "Convert Entries",
              instructions:
                "Use Object.entries to inspect configuration pairs.",
              starterCode:
                'const config = { mode: "production", debug: false };\n\n// Get entries.',
              solution:
                'const config = { mode: "production", debug: false };\nconsole.log(Object.entries(config));',
              checks: [
                { type: "contains", value: "Object.entries" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is destructuring?",
              answer: "Syntax for extracting values from arrays or object properties.",
            },
            {
              question: "What does Object.keys return?",
              answer: "An array containing an object's property names.",
            },
            {
              question: "What does Object.values return?",
              answer: "An array containing an object's property values.",
            },
            {
              question: "What does Object.entries return?",
              answer: "An array of key-value pairs.",
            },
            {
              question: "Can destructuring rename properties?",
              answer: "Yes, object destructuring supports property renaming.",
            },
            {
              question: "Can destructuring provide defaults?",
              answer: "Yes, default values can be specified.",
            },
          ],
        }),

        makeTopic({
          id: "spread-rest",
          title: "Spread & Rest Operators",
          description:
            "Learn how ... expands values and collects remaining arguments or properties.",

          explanation:
            "The spread syntax expands iterable or object values, while rest syntax collects remaining values into an array or object.",

          why:
            "These operators are essential for immutable updates, combining data, function arguments, and React state updates.",

          how:
            "The meaning of `...` depends on context. In an expression it commonly spreads values; in a parameter or destructuring pattern it collects remaining values.",

          syntax:
            'const first = [1, 2];\nconst second = [...first, 3, 4];',

          syntaxExplanation:
            "Spread expands elements into a new array or properties into a new object. Rest collects remaining values.",

          examples:
            'const user = { name: "Rahul", role: "Developer" };\nconst updatedUser = { ...user, role: "Full Stack Developer" };',

          when:
            "Use spread for immutable arrays and objects, combining collections, and React state updates. Use rest for flexible function parameters and destructuring.",

          mistakes:
            "Remember that spread creates shallow copies. Nested objects still share references unless copied separately.",

          realWorld:
            "React state updates, configuration merging, object transformations, function utilities, and API data preparation frequently use spread and rest.",

          practicals: [
            {
              title: "Copy an Array",
              instructions:
                "Create a new array using spread.",
              starterCode:
                "const skills = [\"HTML\", \"CSS\"];\n\n// Copy the array.",
              solution:
                'const skills = ["HTML", "CSS"];\nconst copy = [...skills];\nconsole.log(copy);',
              checks: [
                { type: "contains", value: "[...skills]" },
              ],
            },
            {
              title: "Combine Arrays",
              instructions:
                "Combine frontend and backend skill arrays.",
              starterCode:
                'const frontend = ["HTML", "CSS"];\nconst backend = ["Node.js", "Express"];\n\n// Combine them.',
              solution:
                'const frontend = ["HTML", "CSS"];\nconst backend = ["Node.js", "Express"];\nconst fullStack = [...frontend, ...backend];\nconsole.log(fullStack);',
              checks: [
                { type: "contains", value: "...frontend" },
                { type: "contains", value: "...backend" },
              ],
            },
            {
              title: "Update an Object",
              instructions:
                "Create a new object with an updated role.",
              starterCode:
                'const user = { name: "Rahul", role: "Developer" };\n\n// Update role immutably.',
              solution:
                'const user = { name: "Rahul", role: "Developer" };\nconst updated = { ...user, role: "Full Stack Developer" };\nconsole.log(updated);',
              checks: [
                { type: "contains", value: "...user" },
                { type: "contains", value: "Full Stack Developer" },
              ],
            },
            {
              title: "Use Rest Parameters",
              instructions:
                "Create a function that accepts any number of scores.",
              starterCode:
                "function totalScores() {\n  // Collect arguments.\n}",
              solution:
                "function totalScores(...scores) {\n  return scores.reduce((sum, score) => sum + score, 0);\n}\n\nconsole.log(totalScores(70, 80, 90));",
              checks: [
                { type: "contains", value: "...scores" },
                { type: "contains", value: "reduce" },
              ],
            },
            {
              title: "Merge Configuration",
              instructions:
                "Merge default and custom configuration objects.",
              starterCode:
                'const defaults = { theme: "light", debug: false };\nconst custom = { debug: true };\n\n// Merge them.',
              solution:
                'const defaults = { theme: "light", debug: false };\nconst custom = { debug: true };\nconst config = { ...defaults, ...custom };\nconsole.log(config);',
              checks: [
                { type: "contains", value: "...defaults" },
                { type: "contains", value: "...custom" },
              ],
            },
            {
              title: "Extract Remaining Properties",
              instructions:
                "Extract name and collect the remaining user properties.",
              starterCode:
                'const user = { name: "Rahul", age: 21, role: "Developer" };\n\n// Destructure with rest.',
              solution:
                'const user = { name: "Rahul", age: 21, role: "Developer" };\nconst { name, ...details } = user;\nconsole.log(name, details);',
              checks: [
                { type: "contains", value: "...details" },
                { type: "contains", value: "name" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does spread do?",
              answer: "It expands elements or properties into another structure.",
            },
            {
              question: "What does rest do?",
              answer: "It collects remaining values into a structure.",
            },
            {
              question: "Is spread a deep copy?",
              answer: "No, it creates a shallow copy.",
            },
            {
              question: "Where is spread common in React?",
              answer: "Immutable state and object updates.",
            },
            {
              question: "Can rest collect function arguments?",
              answer: "Yes, rest parameters collect arguments into an array.",
            },
            {
              question: "Can spread merge objects?",
              answer: "Yes, object spread can combine and override properties.",
            },
          ],
        }),

        makeTopic({
          id: "template-literals",
          title: "Template Literals",
          description:
            "Use template literals for readable strings, interpolation, and multiline content.",

          explanation:
            "Template literals use backticks and allow expressions to be embedded directly into strings using `${}`.",

          why:
            "They make dynamic messages, UI text, URLs, and formatted output easier to read.",

          how:
            "JavaScript evaluates expressions inside `${}` and inserts their results into the template literal.",

          syntax:
            'const name = "Rahul";\nconst message = `Hello, ${name}!`;',

          syntaxExplanation:
            "Backticks create a template literal. Expressions inside `${}` are evaluated and converted into text.",

          examples:
            'const product = "Laptop";\nconst price = 60000;\nconst message = `${product} costs ₹${price}.`;',

          when:
            "Use template literals when constructing dynamic messages, URLs, HTML strings, logs, and formatted output.",

          mistakes:
            "Use backticks instead of normal quotes when interpolation is required and keep complex business logic outside the string.",

          realWorld:
            "Template literals are common in UI messages, logs, API URLs, reports, emails, and React JSX expressions.",

          practicals: [
            {
              title: "Create a Greeting",
              instructions:
                "Build a greeting using a user's name.",
              starterCode:
                'const name = "Rahul";\n\n// Build greeting.',
              solution:
                'const name = "Rahul";\nconst greeting = `Hello, ${name}!`;\nconsole.log(greeting);',
              checks: [
                { type: "contains", value: "${name}" },
              ],
            },
            {
              title: "Build Product Text",
              instructions:
                "Create a sentence containing product name and price.",
              starterCode:
                'const product = "Laptop";\nconst price = 60000;\n\n// Build the message.',
              solution:
                'const product = "Laptop";\nconst price = 60000;\nconst message = `${product} costs ₹${price}.`;\nconsole.log(message);',
              checks: [
                { type: "contains", value: "${product}" },
                { type: "contains", value: "${price}" },
              ],
            },
            {
              title: "Create a Profile Summary",
              instructions:
                "Build a profile sentence using three variables.",
              starterCode:
                'const name = "Rahul";\nconst role = "Developer";\nconst city = "Hyderabad";\n\n// Create summary.',
              solution:
                'const name = "Rahul";\nconst role = "Developer";\nconst city = "Hyderabad";\nconst summary = `${name} is a ${role} from ${city}.`;\nconsole.log(summary);',
              checks: [
                { type: "contains", value: "${role}" },
                { type: "contains", value: "${city}" },
              ],
            },
            {
              title: "Build an API URL",
              instructions:
                "Create a URL using a user ID.",
              starterCode:
                "const userId = 42;\n\n// Build the URL.",
              solution:
                'const userId = 42;\nconst url = `/api/users/${userId}`;\nconsole.log(url);',
              checks: [
                { type: "contains", value: "${userId}" },
              ],
            },
            {
              title: "Create a Status Message",
              instructions:
                "Display whether a user is online.",
              starterCode:
                'const name = "Rahul";\nconst online = true;\n\n// Create status message.',
              solution:
                'const name = "Rahul";\nconst online = true;\nconst message = `${name} is ${online ? "online" : "offline"}.`;\nconsole.log(message);',
              checks: [
                { type: "contains", value: "online ?" },
                { type: "contains", value: "${name}" },
              ],
            },
            {
              title: "Create a Multiline Message",
              instructions:
                "Use a template literal to create a multiline developer profile.",
              starterCode:
                'const name = "Rahul";\nconst skill = "React";\n\n// Build the profile.',
              solution:
                'const name = "Rahul";\nconst skill = "React";\nconst profile = `Developer: ${name}\nPrimary Skill: ${skill}`;\nconsole.log(profile);',
              checks: [
                { type: "contains", value: "Primary Skill" },
                { type: "contains", value: "${skill}" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What character creates a template literal?",
              answer: "The backtick character.",
            },
            {
              question: "How do you insert an expression?",
              answer: "Use ${expression}.",
            },
            {
              question: "Can template literals span lines?",
              answer: "Yes.",
            },
            {
              question: "Why use template literals?",
              answer: "They make dynamic strings easier to read and construct.",
            },
            {
              question: "Can expressions be evaluated inside them?",
              answer: "Yes.",
            },
            {
              question: "Where are they useful?",
              answer: "Dynamic messages, URLs, logs, reports, and UI text.",
            },
          ],
        }),

        makeTopic({
          id: "es-modules",
          title: "ES Modules",
          description:
            "Learn import, export, default exports, named exports, and modular JavaScript architecture.",

          explanation:
            "ES modules divide JavaScript applications into reusable files. A module can export functionality and another module can import it.",

          why:
            "Modular code improves organization, reuse, maintainability, testing, and separation of responsibilities.",

          how:
            "An exported binding becomes available to another module through an import statement. Modules are normally loaded using the JavaScript module system.",

          syntax:
            'export const add = (a, b) => a + b;\n\nimport { add } from "./math.js";',

          syntaxExplanation:
            "Named exports are imported using matching names inside braces. A default export can be imported with any local name.",

          examples:
            'export default function formatUser(user) {\n  return user.name;\n}',

          when:
            "Use modules whenever an application contains multiple files or reusable services, utilities, components, or data definitions.",

          mistakes:
            "Common mistakes include incorrect paths, confusing default and named exports, and forgetting to export a value before importing it.",

          realWorld:
            "React projects use modules for components, hooks, utilities, API services, configuration, and page definitions.",

          practicals: [
            {
              title: "Create a Named Export",
              instructions:
                "Export an add function from a module.",
              starterCode:
                "// Create and export add.",
              solution:
                "export const add = (a, b) => a + b;",
              checks: [
                { type: "contains", value: "export" },
                { type: "contains", value: "add" },
              ],
            },
            {
              title: "Create a Default Export",
              instructions:
                "Create a default-exported greeting function.",
              starterCode:
                "// Create default export.",
              solution:
                'export default function greet(name) {\n  return `Hello, ${name}`;\n}',
              checks: [
                { type: "contains", value: "export default" },
                { type: "contains", value: "greet" },
              ],
            },
            {
              title: "Import a Named Export",
              instructions:
                "Import an add function from math.js.",
              starterCode:
                "// Import add.",
              solution:
                'import { add } from "./math.js";\nconsole.log(add(2, 3));',
              checks: [
                { type: "contains", value: 'import { add }' },
              ],
            },
            {
              title: "Import a Default Export",
              instructions:
                "Import a default formatting function.",
              starterCode:
                "// Import formatter.",
              solution:
                'import formatUser from "./formatUser.js";\nconsole.log(formatUser({ name: "Rahul" }));',
              checks: [
                { type: "contains", value: "import formatUser" },
              ],
            },
            {
              title: "Create a Utility Module",
              instructions:
                "Export a reusable multiply function.",
              starterCode:
                "// Create utility.",
              solution:
                "export function multiply(a, b) {\n  return a * b;\n}",
              checks: [
                { type: "contains", value: "export function multiply" },
              ],
            },
            {
              title: "Import Multiple Utilities",
              instructions:
                "Import two named utilities from a module.",
              starterCode:
                "// Import utilities.",
              solution:
                'import { add, multiply } from "./math.js";\nconsole.log(add(2, 3));\nconsole.log(multiply(2, 3));',
              checks: [
                { type: "contains", value: "add" },
                { type: "contains", value: "multiply" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is an ES module?",
              answer: "A JavaScript file that can import and export bindings.",
            },
            {
              question: "What does export do?",
              answer: "It makes a binding available to other modules.",
            },
            {
              question: "What does import do?",
              answer: "It brings exported bindings into a module.",
            },
            {
              question: "What is a named export?",
              answer: "An export identified by its declared name.",
            },
            {
              question: "What is a default export?",
              answer: "A module's primary exported value.",
            },
            {
              question: "Why use modules?",
              answer: "To organize, reuse, test, and maintain application code.",
            },
          ],
        }),

        makeTopic({
          id: "dom-manipulation",
          title: "DOM Manipulation",
          description:
            "Understand how JavaScript finds and changes HTML elements through the DOM.",

          explanation:
            "The Document Object Model represents an HTML page as a tree of objects. JavaScript can select elements and change their content, attributes, classes, and structure.",

          why:
            "DOM APIs provide the foundation for browser interaction and help developers understand how frontend frameworks eventually update the UI.",

          how:
            "The browser parses HTML into a DOM tree. JavaScript accesses it through `document` and methods such as querySelector.",

          syntax:
            'const heading = document.querySelector("#title");\nheading.textContent = "Hello";',

          syntaxExplanation:
            "`document` represents the page. `querySelector` finds an element using a CSS selector, and `textContent` changes its text.",

          examples:
            'const button = document.querySelector("#save");\nbutton.classList.add("active");',

          when:
            "Use direct DOM APIs for browser scripting, small applications, integrations, and learning browser fundamentals. React generally manages the DOM for component UI.",

          mistakes:
            "Avoid selecting nonexistent elements without checking and avoid unnecessary manual DOM manipulation inside React applications.",

          realWorld:
            "DOM APIs remain relevant for browser extensions, legacy applications, lightweight pages, and integrations with third-party widgets.",

          practicals: [
            {
              title: "Select an Element",
              instructions:
                "Select an element with id title.",
              starterCode:
                "// Select the heading.",
              solution:
                'const heading = document.querySelector("#title");\nconsole.log(heading);',
              checks: [
                { type: "contains", value: "querySelector" },
                { type: "contains", value: "#title" },
              ],
            },
            {
              title: "Change Text",
              instructions:
                "Change a heading's text content.",
              starterCode:
                'const heading = document.querySelector("#title");\n\n// Change the text.',
              solution:
                'const heading = document.querySelector("#title");\nheading.textContent = "Welcome to JavaScript";',
              checks: [
                { type: "contains", value: "textContent" },
              ],
            },
            {
              title: "Change a Class",
              instructions:
                "Add an active class to a button.",
              starterCode:
                'const button = document.querySelector("#save");\n\n// Add class.',
              solution:
                'const button = document.querySelector("#save");\nbutton.classList.add("active");',
              checks: [
                { type: "contains", value: "classList.add" },
              ],
            },
            {
              title: "Change an Attribute",
              instructions:
                "Change an image's source attribute.",
              starterCode:
                'const image = document.querySelector("#profile");\n\n// Change source.',
              solution:
                'const image = document.querySelector("#profile");\nimage.setAttribute("src", "profile.jpg");',
              checks: [
                { type: "contains", value: "setAttribute" },
              ],
            },
            {
              title: "Create an Element",
              instructions:
                "Create a paragraph and set its text.",
              starterCode:
                "// Create a paragraph.",
              solution:
                'const paragraph = document.createElement("p");\nparagraph.textContent = "New content";\ndocument.body.appendChild(paragraph);',
              checks: [
                { type: "contains", value: "createElement" },
                { type: "contains", value: "appendChild" },
              ],
            },
            {
              title: "Remove an Element",
              instructions:
                "Select and remove an element from the page.",
              starterCode:
                'const element = document.querySelector("#message");\n\n// Remove it.',
              solution:
                'const element = document.querySelector("#message");\nelement.remove();',
              checks: [
                { type: "contains", value: ".remove()" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is the DOM?",
              answer: "An object representation of an HTML document.",
            },
            {
              question: "What does querySelector do?",
              answer: "It returns the first element matching a CSS selector.",
            },
            {
              question: "What does textContent change?",
              answer: "The text contained by an element.",
            },
            {
              question: "What does classList.add do?",
              answer: "It adds a CSS class to an element.",
            },
            {
              question: "What does createElement do?",
              answer: "It creates a new DOM element.",
            },
            {
              question: "Why learn DOM manipulation before React?",
              answer: "It helps explain browser UI behavior and framework rendering concepts.",
            },
          ],
        }),

        makeTopic({
          id: "dom-events-forms",
          title: "DOM Events & Forms",
          description:
            "Handle clicks, input events, form submission, and basic browser form behavior.",

          explanation:
            "Browser events represent actions such as clicks, typing, focus, submission, and keyboard input. JavaScript can listen for events and respond to them.",

          why:
            "Interactive applications depend on user actions. Forms also require validation and controlled submission behavior.",

          how:
            "An event listener registers a callback. When the event occurs, the browser invokes the callback with an event object.",

          syntax:
            'button.addEventListener("click", () => {\n  console.log("Clicked");\n});',

          syntaxExplanation:
            "`addEventListener` accepts an event name and callback function. The callback executes when that event occurs.",

          examples:
            'form.addEventListener("submit", event => {\n  event.preventDefault();\n  console.log("Form submitted");\n});',

          when:
            "Use events for browser interactions, forms, buttons, keyboard input, validation, and custom UI behavior.",

          mistakes:
            "Avoid forgetting preventDefault for browser form submission when needed and avoid registering unnecessary duplicate listeners.",

          realWorld:
            "Login forms, search boxes, checkout forms, buttons, menus, and interactive browser applications rely on event handling.",

          practicals: [
            {
              title: "Handle a Button Click",
              instructions:
                "Add a click event listener to a button.",
              starterCode:
                'const button = document.querySelector("#save");\n\n// Add click handler.',
              solution:
                'const button = document.querySelector("#save");\nbutton.addEventListener("click", () => {\n  console.log("Saved");\n});',
              checks: [
                { type: "contains", value: "addEventListener" },
                { type: "contains", value: '"click"' },
              ],
            },
            {
              title: "Read Input Value",
              instructions:
                "Read the value entered into a text input when a button is clicked.",
              starterCode:
                'const input = document.querySelector("#name");\nconst button = document.querySelector("#submit");\n\n// Add handler.',
              solution:
                'const input = document.querySelector("#name");\nconst button = document.querySelector("#submit");\n\nbutton.addEventListener("click", () => {\n  console.log(input.value);\n});',
              checks: [
                { type: "contains", value: "input.value" },
                { type: "contains", value: '"click"' },
              ],
            },
            {
              title: "Handle Form Submit",
              instructions:
                "Prevent normal form submission and print a message.",
              starterCode:
                'const form = document.querySelector("#loginForm");\n\n// Handle submit.',
              solution:
                'const form = document.querySelector("#loginForm");\n\nform.addEventListener("submit", event => {\n  event.preventDefault();\n  console.log("Login submitted");\n});',
              checks: [
                { type: "contains", value: "preventDefault" },
                { type: "contains", value: '"submit"' },
              ],
            },
            {
              title: "Validate Required Input",
              instructions:
                "Check whether a username field is empty.",
              starterCode:
                'const username = document.querySelector("#username");\n\n// Validate it.',
              solution:
                'const username = document.querySelector("#username");\n\nif (username.value.trim() === "") {\n  console.log("Username required");\n}',
              checks: [
                { type: "contains", value: "trim" },
                { type: "contains", value: "required" },
              ],
            },
            {
              title: "Handle Input Event",
              instructions:
                "Print the current input value whenever the user types.",
              starterCode:
                'const input = document.querySelector("#search");\n\n// Add input listener.',
              solution:
                'const input = document.querySelector("#search");\n\ninput.addEventListener("input", event => {\n  console.log(event.target.value);\n});',
              checks: [
                { type: "contains", value: '"input"' },
                { type: "contains", value: "event.target.value" },
              ],
            },
            {
              title: "Build a Simple Form Handler",
              instructions:
                "Handle a form containing name and email fields.",
              starterCode:
                'const form = document.querySelector("#registerForm");\n\n// Handle registration.',
              solution:
                'const form = document.querySelector("#registerForm");\n\nform.addEventListener("submit", event => {\n  event.preventDefault();\n  const name = form.elements.name.value;\n  const email = form.elements.email.value;\n  console.log(name, email);\n});',
              checks: [
                { type: "contains", value: "preventDefault" },
                { type: "contains", value: "form.elements" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is an event?",
              answer: "A browser occurrence such as a click, input, or submit.",
            },
            {
              question: "What does addEventListener do?",
              answer: "Registers a callback for an event.",
            },
            {
              question: "Why use preventDefault?",
              answer: "To stop the browser's default action when appropriate.",
            },
            {
              question: "What does input.value provide?",
              answer: "The current value of a form input.",
            },
            {
              question: "What is event.target?",
              answer: "The element associated with the event.",
            },
            {
              question: "Why are form events important?",
              answer: "They allow applications to validate and process user input.",
            },
          ],
        }),
      ],
    },

    {
      id: "intermediate",
      name: "Intermediate",
      description:
        "Handle asynchronous programming, API data, browser storage, debugging, and testing.",

      topics: [
        makeTopic({
          id: "json-data-handling",
          title: "JSON & Data Handling",
          description:
            "Understand JSON structure and convert between JavaScript values and JSON strings.",

          explanation:
            "JSON is a text-based data format commonly used to exchange structured data between clients and servers.",

          why:
            "Frontend applications frequently receive JSON from REST APIs and send JSON payloads to backend services.",

          how:
            "JSON.stringify converts a JavaScript value into a JSON string. JSON.parse converts valid JSON text into a JavaScript value.",

          syntax:
            'const json = JSON.stringify({ name: "Rahul" });\nconst user = JSON.parse(json);',

          syntaxExplanation:
            "stringify serializes JavaScript data. parse deserializes JSON text into JavaScript data.",

          examples:
            'const payload = JSON.stringify({ email: "rahul@example.com" });',

          when:
            "Use JSON when communicating with APIs, storing structured data as text, or exchanging data between systems.",

          mistakes:
            "Do not parse invalid JSON, confuse JSON with JavaScript object syntax, or manually build JSON strings when serialization is available.",

          realWorld:
            "REST APIs, browser storage, configuration files, backend communication, and frontend data loading use JSON extensively.",

          practicals: [
            {
              title: "Convert Object to JSON",
              instructions:
                "Convert a user object into a JSON string.",
              starterCode:
                'const user = { name: "Rahul", age: 21 };\n\n// Convert to JSON.',
              solution:
                'const user = { name: "Rahul", age: 21 };\nconst json = JSON.stringify(user);\nconsole.log(json);',
              checks: [
                { type: "contains", value: "JSON.stringify" },
              ],
            },
            {
              title: "Parse JSON",
              instructions:
                "Convert a JSON string into a JavaScript object.",
              starterCode:
                'const json = \'{"name":"Rahul"}\';\n\n// Parse JSON.',
              solution:
                'const json = \'{"name":"Rahul"}\';\nconst user = JSON.parse(json);\nconsole.log(user.name);',
              checks: [
                { type: "contains", value: "JSON.parse" },
              ],
            },
            {
              title: "Create an API Payload",
              instructions:
                "Create a JSON payload containing name and email.",
              starterCode:
                'const data = {\n  name: "Rahul",\n  email: "rahul@example.com"\n};\n\n// Serialize it.',
              solution:
                'const data = {\n  name: "Rahul",\n  email: "rahul@example.com"\n};\nconst payload = JSON.stringify(data);\nconsole.log(payload);',
              checks: [
                { type: "contains", value: "payload" },
                { type: "contains", value: "JSON.stringify" },
              ],
            },
            {
              title: "Read Parsed Data",
              instructions:
                "Parse product JSON and display its price.",
              starterCode:
                'const json = \'{"name":"Laptop","price":60000}\';\n\n// Parse and read price.',
              solution:
                'const json = \'{"name":"Laptop","price":60000}\';\nconst product = JSON.parse(json);\nconsole.log(product.price);',
              checks: [
                { type: "contains", value: "JSON.parse" },
                { type: "contains", value: "product.price" },
              ],
            },
            {
              title: "Serialize an Array",
              instructions:
                "Convert a skills array to JSON.",
              starterCode:
                'const skills = ["HTML", "CSS", "JavaScript"];\n\n// Serialize.',
              solution:
                'const skills = ["HTML", "CSS", "JavaScript"];\nconst json = JSON.stringify(skills);\nconsole.log(json);',
              checks: [
                { type: "contains", value: "JSON.stringify" },
                { type: "contains", value: "skills" },
              ],
            },
            {
              title: "Handle API-like Data",
              instructions:
                "Parse a JSON response containing user data.",
              starterCode:
                'const response = \'{"id":1,"name":"Rahul","role":"Developer"}\';\n\n// Parse it.',
              solution:
                'const response = \'{"id":1,"name":"Rahul","role":"Developer"}\';\nconst user = JSON.parse(response);\nconsole.log(user.id, user.name, user.role);',
              checks: [
                { type: "contains", value: "JSON.parse" },
                { type: "contains", value: "user.role" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is JSON?",
              answer: "A text-based format for structured data exchange.",
            },
            {
              question: "What does JSON.stringify do?",
              answer: "Converts a JavaScript value into a JSON string.",
            },
            {
              question: "What does JSON.parse do?",
              answer: "Converts JSON text into a JavaScript value.",
            },
            {
              question: "Where is JSON commonly used?",
              answer: "APIs, storage, configuration, and data exchange.",
            },
            {
              question: "Is JSON the same as a JavaScript object?",
              answer: "No. JSON is text; a JavaScript object is a runtime value.",
            },
            {
              question: "Why is JSON important for React?",
              answer: "React applications frequently consume JSON API responses.",
            },
          ],
        }),

        makeTopic({
          id: "error-handling",
          title: "Error Handling",
          description:
            "Handle runtime errors safely with try, catch, finally, and custom errors.",

          explanation:
            "Error handling allows applications to detect failures and respond without unexpectedly terminating important workflows.",

          why:
            "Network requests, parsing, user input, authentication, and external services can fail and require predictable handling.",

          how:
            "Code inside try is executed normally. If an error occurs, catch receives it. finally runs after either successful or failed execution.",

          syntax:
            'try {\n  const data = JSON.parse(input);\n} catch (error) {\n  console.error(error.message);\n}',

          syntaxExplanation:
            "The try block contains risky operations. The catch block handles errors. finally is useful for cleanup that should happen regardless of success.",

          examples:
            'try {\n  JSON.parse("{invalid}");\n} catch (error) {\n  console.log("Invalid JSON");\n}',

          when:
            "Use error handling around parsing, API calls, file operations, authentication flows, and other operations that may fail.",

          mistakes:
            "Avoid empty catch blocks, exposing sensitive internal errors, and using exceptions for normal control flow.",

          realWorld:
            "Production applications use error handling for network failures, invalid API responses, authentication errors, and data-processing failures.",

          practicals: [
            {
              title: "Catch Invalid JSON",
              instructions:
                "Safely parse invalid JSON and display an error.",
              starterCode:
                'const input = "{invalid}";\n\n// Add error handling.',
              solution:
                'const input = "{invalid}";\n\ntry {\n  const data = JSON.parse(input);\n  console.log(data);\n} catch (error) {\n  console.log("Invalid JSON");\n}',
              checks: [
                { type: "contains", value: "try" },
                { type: "contains", value: "catch" },
              ],
            },
            {
              title: "Handle Division Validation",
              instructions:
                "Throw an error when attempting to divide by zero.",
              starterCode:
                "function divide(a, b) {\n  // Validate b.\n}",
              solution:
                'function divide(a, b) {\n  if (b === 0) {\n    throw new Error("Cannot divide by zero");\n  }\n  return a / b;\n}\n\nconsole.log(divide(10, 2));',
              checks: [
                { type: "contains", value: "throw new Error" },
                { type: "contains", value: "b === 0" },
              ],
            },
            {
              title: "Use Finally",
              instructions:
                "Use finally to display a cleanup message.",
              starterCode:
                "try {\n  console.log(\"Working\");\n} catch (error) {\n  console.log(error);\n}\n\n// Add finally.",
              solution:
                'try {\n  console.log("Working");\n} catch (error) {\n  console.log(error);\n} finally {\n  console.log("Finished");\n}',
              checks: [
                { type: "contains", value: "finally" },
              ],
            },
            {
              title: "Validate Required Data",
              instructions:
                "Throw an error if a username is missing.",
              starterCode:
                'function validateUser(username) {\n  // Validate username.\n}',
              solution:
                'function validateUser(username) {\n  if (!username) {\n    throw new Error("Username required");\n  }\n  return true;\n}',
              checks: [
                { type: "contains", value: "throw new Error" },
                { type: "contains", value: "username" },
              ],
            },
            {
              title: "Catch a Function Error",
              instructions:
                "Call a function inside try/catch and handle its error.",
              starterCode:
                "function loadData() {\n  throw new Error(\"Network failure\");\n}\n\n// Handle the error.",
              solution:
                'function loadData() {\n  throw new Error("Network failure");\n}\n\ntry {\n  loadData();\n} catch (error) {\n  console.log("Request failed");\n}',
              checks: [
                { type: "contains", value: "loadData()" },
                { type: "contains", value: "catch" },
              ],
            },
            {
              title: "Create a Safe Parser",
              instructions:
                "Create a function that returns null when JSON parsing fails.",
              starterCode:
                "function parseData(value) {\n  // Safely parse JSON.\n}",
              solution:
                "function parseData(value) {\n  try {\n    return JSON.parse(value);\n  } catch (error) {\n    return null;\n  }\n}",
              checks: [
                { type: "contains", value: "JSON.parse" },
                { type: "contains", value: "return null" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does try do?",
              answer: "Contains code that may throw an error.",
            },
            {
              question: "What does catch do?",
              answer: "Handles an error thrown from the try block.",
            },
            {
              question: "What does finally do?",
              answer: "Runs after try/catch regardless of success or failure.",
            },
            {
              question: "How do you create an error?",
              answer: "Use new Error() and throw it when appropriate.",
            },
            {
              question: "Why avoid empty catch blocks?",
              answer: "They hide failures and make debugging difficult.",
            },
            {
              question: "Where is error handling important?",
              answer: "APIs, parsing, authentication, validation, and external services.",
            },
          ],
        }),

        makeTopic({
          id: "callbacks",
          title: "Callbacks",
          description:
            "Understand callback functions and how asynchronous JavaScript APIs use them.",

          explanation:
            "A callback is a function passed to another function so it can be invoked later or during a particular operation.",

          why:
            "Callbacks are foundational to JavaScript event handling, array methods, timers, and many asynchronous APIs.",

          how:
            "A function receives another function as an argument and invokes it when the required operation or event occurs.",

          syntax:
            "function process(value, callback) {\n  callback(value * 2);\n}",

          syntaxExplanation:
            "The callback is passed as a function argument. The receiving function decides when and how to call it.",

          examples:
            'setTimeout(() => {\n  console.log("Finished");\n}, 1000);',

          when:
            "Use callbacks for event handlers, array methods, timers, and APIs that accept functions.",

          mistakes:
            "Avoid deeply nested callback chains and unclear callback responsibilities. Promises and async/await are often better for complex asynchronous flows.",

          realWorld:
            "Browser events, timers, array processing, Node.js APIs, and third-party libraries use callbacks extensively.",

          practicals: [
            {
              title: "Create a Callback Function",
              instructions:
                "Create a function that receives a callback and executes it.",
              starterCode:
                "function runTask(callback) {\n  // Execute callback.\n}",
              solution:
                "function runTask(callback) {\n  callback();\n}\n\nrunTask(() => console.log(\"Task complete\"));",
              checks: [
                { type: "contains", value: "callback()" },
                { type: "contains", value: "runTask" },
              ],
            },
            {
              title: "Process a Number",
              instructions:
                "Pass a number to a callback that doubles it.",
              starterCode:
                "function processNumber(number, callback) {\n  // Process number.\n}",
              solution:
                "function processNumber(number, callback) {\n  callback(number * 2);\n}\n\nprocessNumber(5, result => console.log(result));",
              checks: [
                { type: "contains", value: "callback" },
                { type: "contains", value: "number * 2" },
              ],
            },
            {
              title: "Use setTimeout",
              instructions:
                "Print a message after one second.",
              starterCode:
                "// Create delayed callback.",
              solution:
                'setTimeout(() => {\n  console.log("Finished");\n}, 1000);',
              checks: [
                { type: "contains", value: "setTimeout" },
                { type: "contains", value: "1000" },
              ],
            },
            {
              title: "Use map Callback",
              instructions:
                "Double each number using map.",
              starterCode:
                "const numbers = [1, 2, 3];\n\n// Transform them.",
              solution:
                "const numbers = [1, 2, 3];\nconst doubled = numbers.map(number => number * 2);\nconsole.log(doubled);",
              checks: [
                { type: "contains", value: "map" },
                { type: "contains", value: "number * 2" },
              ],
            },
            {
              title: "Create a Success Callback",
              instructions:
                "Create a function that calls a success callback when validation passes.",
              starterCode:
                "function validate(value, onSuccess) {\n  // Add validation.\n}",
              solution:
                'function validate(value, onSuccess) {\n  if (value) {\n    onSuccess(value);\n  }\n}\n\nvalidate("Rahul", value => console.log(value));',
              checks: [
                { type: "contains", value: "onSuccess" },
                { type: "contains", value: "if (value)" },
              ],
            },
            {
              title: "Create a Completion Callback",
              instructions:
                "Call a completion callback after processing data.",
              starterCode:
                "function processData(data, done) {\n  // Process and complete.\n}",
              solution:
                "function processData(data, done) {\n  console.log(data);\n  done();\n}\n\nprocessData(\"API data\", () => console.log(\"Complete\"));",
              checks: [
                { type: "contains", value: "done()" },
                { type: "contains", value: "processData" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is a callback?",
              answer: "A function passed to another function for later execution.",
            },
            {
              question: "Where are callbacks used?",
              answer: "Events, timers, array methods, and asynchronous APIs.",
            },
            {
              question: "What is callback nesting?",
              answer: "Multiple callbacks nested inside one another.",
            },
            {
              question: "What problem can deep callbacks cause?",
              answer: "Complexity and difficult error handling.",
            },
            {
              question: "Is map callback-based?",
              answer: "Yes, map receives a callback.",
            },
            {
              question: "What can replace complex callback chains?",
              answer: "Promises and async/await.",
            },
          ],
        }),

        makeTopic({
          id: "promises",
          title: "Promises",
          description:
            "Understand promise states, then, catch, finally, and promise-based asynchronous workflows.",

          explanation:
            "A Promise represents the eventual result of an asynchronous operation. It can be pending, fulfilled, or rejected.",

          why:
            "Promises provide a structured way to handle asynchronous results and errors without deeply nested callbacks.",

          how:
            "A promise starts pending. It becomes fulfilled when the operation succeeds or rejected when it fails. then handles fulfillment and catch handles rejection.",

          syntax:
            'fetch("/api/users")\n  .then(response => response.json())\n  .then(data => console.log(data))\n  .catch(error => console.error(error));',

          syntaxExplanation:
            "`then` registers fulfillment handlers, `catch` handles rejection, and `finally` can perform cleanup after either outcome.",

          examples:
            'const promise = Promise.resolve("Success");\npromise.then(value => console.log(value));',

          when:
            "Use promises for network requests, timers, asynchronous services, and APIs that return promise-based results.",

          mistakes:
            "Avoid forgetting to return promises in chains, ignoring rejections, and creating unnecessary nested promise chains.",

          realWorld:
            "Fetch requests, database operations, authentication services, file operations, and third-party APIs commonly return promises.",

          practicals: [
            {
              title: "Create a Resolved Promise",
              instructions:
                "Create a resolved promise and print its value.",
              starterCode:
                "// Create resolved promise.",
              solution:
                'const promise = Promise.resolve("Success");\npromise.then(value => console.log(value));',
              checks: [
                { type: "contains", value: "Promise.resolve" },
                { type: "contains", value: ".then" },
              ],
            },
            {
              title: "Handle Rejection",
              instructions:
                "Create a rejected promise and handle the error.",
              starterCode:
                "// Create rejected promise.",
              solution:
                'Promise.reject(new Error("Failed"))\n  .catch(error => console.log(error.message));',
              checks: [
                { type: "contains", value: "Promise.reject" },
                { type: "contains", value: ".catch" },
              ],
            },
            {
              title: "Create a Delayed Promise",
              instructions:
                "Resolve a promise after one second.",
              starterCode:
                "// Create delayed promise.",
              solution:
                'const delayed = new Promise(resolve => {\n  setTimeout(() => resolve("Done"), 1000);\n});\n\ndelayed.then(value => console.log(value));',
              checks: [
                { type: "contains", value: "new Promise" },
                { type: "contains", value: "resolve" },
              ],
            },
            {
              title: "Chain Promise Results",
              instructions:
                "Create a promise chain that doubles a number and then adds 10.",
              starterCode:
                "Promise.resolve(5)\n  // Continue the chain.",
              solution:
                "Promise.resolve(5)\n  .then(value => value * 2)\n  .then(value => value + 10)\n  .then(value => console.log(value));",
              checks: [
                { type: "contains", value: ".then" },
                { type: "contains", value: "value * 2" },
              ],
            },
            {
              title: "Use Finally",
              instructions:
                "Add a finally handler to a promise.",
              starterCode:
                'Promise.resolve("Saved")\n  .then(value => console.log(value))\n  // Add finally.',
              solution:
                'Promise.resolve("Saved")\n  .then(value => console.log(value))\n  .finally(() => console.log("Finished"));',
              checks: [
                { type: "contains", value: ".finally" },
              ],
            },
            {
              title: "Handle an API-like Promise",
              instructions:
                "Create a promise representing user data and process it.",
              starterCode:
                "// Create user promise.",
              solution:
                'Promise.resolve({ name: "Rahul", role: "Developer" })\n  .then(user => console.log(user.name, user.role))\n  .catch(error => console.error(error));',
              checks: [
                { type: "contains", value: "Promise.resolve" },
                { type: "contains", value: ".catch" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does a Promise represent?",
              answer: "The eventual result of an asynchronous operation.",
            },
            {
              question: "What are Promise states?",
              answer: "Pending, fulfilled, and rejected.",
            },
            {
              question: "What does then handle?",
              answer: "A fulfilled promise result.",
            },
            {
              question: "What does catch handle?",
              answer: "Promise rejection or errors.",
            },
            {
              question: "What does finally do?",
              answer: "Runs after the promise settles.",
            },
            {
              question: "Why use promises?",
              answer: "They organize asynchronous results and error handling.",
            },
          ],
        }),

        makeTopic({
          id: "async-await",
          title: "Async/Await",
          description:
            "Write readable asynchronous JavaScript using async functions and await.",

          explanation:
            "Async/await is syntax built on promises that makes asynchronous code easier to read and structure.",

          why:
            "It allows asynchronous workflows to be written in a style that resembles synchronous code while preserving non-blocking behavior.",

          how:
            "An async function returns a promise. `await` pauses execution inside that async function until the awaited promise settles.",

          syntax:
            'async function loadData() {\n  const response = await fetch("/api/users");\n  const data = await response.json();\n  return data;\n}',

          syntaxExplanation:
            "`async` marks a function as promise-based. `await` waits for a promise result inside that function.",

          examples:
            'async function getUser() {\n  const response = await fetch("/api/users/1");\n  return response.json();\n}',

          when:
            "Use async/await for API calls, sequential asynchronous workflows, and code where readable error handling is important.",

          mistakes:
            "Remember that await is normally used inside async functions and that network responses still need validation and error handling.",

          realWorld:
            "React data fetching, backend API calls, authentication, database operations, and file-processing workflows use async/await.",

          practicals: [
            {
              title: "Create an Async Function",
              instructions:
                "Create an async function that awaits a resolved promise.",
              starterCode:
                "async function run() {\n  // Await a promise.\n}",
              solution:
                'async function run() {\n  const result = await Promise.resolve("Done");\n  console.log(result);\n}\n\nrun();',
              checks: [
                { type: "contains", value: "async function" },
                { type: "contains", value: "await" },
              ],
            },
            {
              title: "Handle Async Errors",
              instructions:
                "Use try/catch inside an async function.",
              starterCode:
                "async function load() {\n  // Add try/catch.\n}",
              solution:
                'async function load() {\n  try {\n    const result = await Promise.resolve("Success");\n    console.log(result);\n  } catch (error) {\n    console.error(error);\n  }\n}',
              checks: [
                { type: "contains", value: "await" },
                { type: "contains", value: "catch" },
              ],
            },
            {
              title: "Await JSON Data",
              instructions:
                "Await a promise containing a user object.",
              starterCode:
                "async function getUser() {\n  // Await user data.\n}",
              solution:
                'async function getUser() {\n  const user = await Promise.resolve({ name: "Rahul" });\n  console.log(user.name);\n}\n\ngetUser();',
              checks: [
                { type: "contains", value: "await" },
                { type: "contains", value: "user.name" },
              ],
            },
            {
              title: "Sequential Async Tasks",
              instructions:
                "Await two asynchronous tasks in sequence.",
              starterCode:
                "async function runTasks() {\n  // Add two awaits.\n}",
              solution:
                'async function runTasks() {\n  const first = await Promise.resolve("First");\n  const second = await Promise.resolve("Second");\n  console.log(first, second);\n}\n\nrunTasks();',
              checks: [
                { type: "contains", value: "const first" },
                { type: "contains", value: "const second" },
              ],
            },
            {
              title: "Create an Async API Function",
              instructions:
                "Create an async function that fetches users.",
              starterCode:
                "async function getUsers() {\n  // Fetch users.\n}",
              solution:
                'async function getUsers() {\n  const response = await fetch("/api/users");\n  return response.json();\n}',
              checks: [
                { type: "contains", value: "fetch" },
                { type: "contains", value: "await" },
              ],
            },
            {
              title: "Validate an Async Response",
              instructions:
                "Throw an error when an async API response is not successful.",
              starterCode:
                "async function loadUsers() {\n  const response = await fetch(\"/api/users\");\n  // Validate response.\n}",
              solution:
                'async function loadUsers() {\n  const response = await fetch("/api/users");\n\n  if (!response.ok) {\n    throw new Error("Request failed");\n  }\n\n  return response.json();\n}',
              checks: [
                { type: "contains", value: "response.ok" },
                { type: "throw", value: "Error" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does async do?",
              answer: "It makes a function return a promise.",
            },
            {
              question: "What does await do?",
              answer: "Waits for a promise result inside an async function.",
            },
            {
              question: "Does await block the entire browser?",
              answer: "No, it pauses only the async function's execution.",
            },
            {
              question: "Where should errors be handled?",
              answer: "Usually with try/catch around operations that may fail.",
            },
            {
              question: "Can async functions return values?",
              answer: "Yes, their returned values become fulfilled promise results.",
            },
            {
              question: "Why use async/await?",
              answer: "It makes asynchronous workflows easier to read and maintain.",
            },
          ],
        }),

        makeTopic({
          id: "fetch-api",
          title: "Fetch API",
          description:
            "Make HTTP requests from JavaScript using fetch and process API responses.",

          explanation:
            "The Fetch API provides a promise-based interface for making HTTP requests from browser JavaScript.",

          why:
            "Frontend applications need APIs to load users, products, authentication data, dashboards, and other server resources.",

          how:
            "fetch sends a request and returns a promise for a Response object. The response can be checked and converted to JSON.",

          syntax:
            'const response = await fetch("/api/users");\nconst data = await response.json();',

          syntaxExplanation:
            "`fetch` returns a promise. `response.ok` can indicate HTTP success, and `response.json()` reads a JSON response body.",

          examples:
            'const response = await fetch("/api/users", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ name: "Rahul" })\n});',

          when:
            "Use fetch for browser-to-server communication, API integrations, CRUD operations, and external HTTP resources.",

          mistakes:
            "Always check HTTP success, handle network failures, send appropriate headers, and serialize request bodies when required.",

          realWorld:
            "React applications use fetch or HTTP libraries to communicate with backend REST APIs.",

          practicals: [
            {
              title: "GET Users",
              instructions:
                "Fetch users from an API and convert the response to JSON.",
              starterCode:
                "async function getUsers() {\n  // Fetch users.\n}",
              solution:
                'async function getUsers() {\n  const response = await fetch("/api/users");\n  const users = await response.json();\n  console.log(users);\n}',
              checks: [
                { type: "contains", value: "fetch" },
                { type: "contains", value: "response.json" },
              ],
            },
            {
              title: "Check Response Status",
              instructions:
                "Throw an error when an API request fails.",
              starterCode:
                "async function load() {\n  const response = await fetch(\"/api/users\");\n  // Check response.\n}",
              solution:
                'async function load() {\n  const response = await fetch("/api/users");\n\n  if (!response.ok) {\n    throw new Error("Request failed");\n  }\n\n  return response.json();\n}',
              checks: [
                { type: "contains", value: "response.ok" },
                { type: "contains", value: "throw" },
              ],
            },
            {
              title: "POST User",
              instructions:
                "Send a JSON user object using POST.",
              starterCode:
                "async function createUser() {\n  // Send request.\n}",
              solution:
                'async function createUser() {\n  const response = await fetch("/api/users", {\n    method: "POST",\n    headers: { "Content-Type": "application/json" },\n    body: JSON.stringify({ name: "Rahul" })\n  });\n\n  return response.json();\n}',
              checks: [
                { type: "contains", value: '"POST"' },
                { type: "contains", value: "JSON.stringify" },
              ],
            },
            {
              title: "Fetch a Single User",
              instructions:
                "Build a URL using a user ID and fetch that user.",
              starterCode:
                "async function getUser(id) {\n  // Fetch by ID.\n}",
              solution:
                'async function getUser(id) {\n  const response = await fetch(`/api/users/${id}`);\n  return response.json();\n}',
              checks: [
                { type: "contains", value: "${id}" },
                { type: "contains", value: "fetch" },
              ],
            },
            {
              title: "Handle Network Failure",
              instructions:
                "Use try/catch around a fetch request.",
              starterCode:
                "async function loadData() {\n  // Add error handling.\n}",
              solution:
                'async function loadData() {\n  try {\n    const response = await fetch("/api/data");\n    return await response.json();\n  } catch (error) {\n    console.error("Network error", error);\n  }\n}',
              checks: [
                { type: "contains", value: "try" },
                { type: "contains", value: "catch" },
              ],
            },
            {
              title: "Create a DELETE Request",
              instructions:
                "Send a DELETE request for a user ID.",
              starterCode:
                "async function deleteUser(id) {\n  // Send DELETE request.\n}",
              solution:
                'async function deleteUser(id) {\n  const response = await fetch(`/api/users/${id}`, {\n    method: "DELETE"\n  });\n\n  return response.ok;\n}',
              checks: [
                { type: "contains", value: '"DELETE"' },
                { type: "contains", value: "response.ok" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does fetch return?",
              answer: "A promise that resolves to a Response object.",
            },
            {
              question: "How do you read JSON?",
              answer: "Call response.json().",
            },
            {
              question: "What does response.ok indicate?",
              answer: "Whether the HTTP status is in the successful range.",
            },
            {
              question: "How do you send JSON?",
              answer: "Use JSON.stringify in the request body.",
            },
            {
              question: "What header is common for JSON?",
              answer: "Content-Type: application/json.",
            },
            {
              question: "Should fetch errors be handled?",
              answer: "Yes, network and HTTP failures should be handled appropriately.",
            },
          ],
        }),

        makeTopic({
          id: "local-storage-session-storage",
          title: "Local Storage & Session Storage",
          description:
            "Store browser-side data using localStorage and sessionStorage.",

          explanation:
            "Web Storage provides key-value storage in the browser. localStorage persists across browser sessions, while sessionStorage is associated with the current browser tab session.",

          why:
            "Applications sometimes need to remember preferences, temporary state, or small pieces of client-side data.",

          how:
            "Storage APIs store string values. Objects and arrays should be serialized with JSON before storage.",

          syntax:
            'localStorage.setItem("theme", "dark");\nconst theme = localStorage.getItem("theme");',

          syntaxExplanation:
            "`setItem` stores a string, `getItem` retrieves it, and `removeItem` deletes a stored key.",

          examples:
            'const settings = { theme: "dark" };\nlocalStorage.setItem("settings", JSON.stringify(settings));',

          when:
            "Use storage for non-sensitive preferences and small client-side values. Do not store sensitive secrets casually in browser storage.",

          mistakes:
            "Avoid storing passwords or sensitive tokens without understanding security implications. Remember that storage values are strings.",

          realWorld:
            "Theme preferences, onboarding state, draft forms, recently selected filters, and small application preferences can use browser storage.",

          practicals: [
            {
              title: "Store a Theme",
              instructions:
                "Save a dark theme preference in localStorage.",
              starterCode:
                "// Store theme.",
              solution:
                'localStorage.setItem("theme", "dark");',
              checks: [
                { type: "contains", value: "localStorage.setItem" },
                { type: "contains", value: '"dark"' },
              ],
            },
            {
              title: "Read a Theme",
              instructions:
                "Read the theme from localStorage.",
              starterCode:
                "// Read theme.",
              solution:
                'const theme = localStorage.getItem("theme");\nconsole.log(theme);',
              checks: [
                { type: "contains", value: "getItem" },
                { type: "contains", value: "theme" },
              ],
            },
            {
              title: "Remove a Preference",
              instructions:
                "Remove the theme preference.",
              starterCode:
                '// Remove "theme".',
              solution:
                'localStorage.removeItem("theme");',
              checks: [
                { type: "contains", value: "removeItem" },
              ],
            },
            {
              title: "Store an Object",
              instructions:
                "Serialize a settings object before storing it.",
              starterCode:
                'const settings = { theme: "dark", language: "en" };\n\n// Store settings.',
              solution:
                'const settings = { theme: "dark", language: "en" };\nlocalStorage.setItem("settings", JSON.stringify(settings));',
              checks: [
                { type: "contains", value: "JSON.stringify" },
                { type: "contains", value: "setItem" },
              ],
            },
            {
              title: "Read Stored Object",
              instructions:
                "Read and parse a stored settings object.",
              starterCode:
                'const stored = localStorage.getItem("settings");\n\n// Parse it.',
              solution:
                'const stored = localStorage.getItem("settings");\nconst settings = stored ? JSON.parse(stored) : null;\nconsole.log(settings);',
              checks: [
                { type: "contains", value: "JSON.parse" },
                { type: "contains", value: "settings" },
              ],
            },
            {
              title: "Use Session Storage",
              instructions:
                "Store a temporary session identifier.",
              starterCode:
                "// Store session ID.",
              solution:
                'sessionStorage.setItem("sessionId", "abc123");\nconsole.log(sessionStorage.getItem("sessionId"));',
              checks: [
                { type: "contains", value: "sessionStorage.setItem" },
                { type: "contains", value: "sessionStorage.getItem" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does localStorage store?",
              answer: "String key-value data that normally persists across sessions.",
            },
            {
              question: "What does sessionStorage store?",
              answer: "String key-value data associated with a browser tab session.",
            },
            {
              question: "Can storage directly store objects?",
              answer: "No, objects are normally serialized to JSON strings.",
            },
            {
              question: "What does setItem do?",
              answer: "Stores a value under a key.",
            },
            {
              question: "What does getItem do?",
              answer: "Retrieves a stored value.",
            },
            {
              question: "Should passwords be stored there?",
              answer: "No, browser storage is not appropriate for storing passwords.",
            },
          ],
        }),

        makeTopic({
          id: "debugging-testing",
          title: "JavaScript Debugging & Testing",
          description:
            "Learn practical debugging techniques and basic automated testing concepts.",

          explanation:
            "Debugging is the process of finding and fixing incorrect behavior. Testing verifies that code behaves as expected.",

          why:
            "Professional applications need reliable code and repeatable ways to identify regressions.",

          how:
            "Developers inspect logs, use browser developer tools, set breakpoints, examine values, and write tests for expected behavior.",

          syntax:
            'function add(a, b) {\n  return a + b;\n}\n\nconsole.assert(add(2, 3) === 5);',

          syntaxExplanation:
            "`console.log` observes values, `debugger` can pause execution in developer tools, and assertions can verify expected results.",

          examples:
            'function isAdult(age) {\n  return age >= 18;\n}\n\nconsole.assert(isAdult(21) === true);',

          when:
            "Debug during development and add tests around important business logic and reusable functions.",

          mistakes:
            "Do not rely only on console logs, ignore failing tests, or change multiple unrelated pieces of code while debugging.",

          realWorld:
            "Professional frontend teams use browser DevTools, unit tests, integration tests, and automated CI checks to maintain reliability.",

          practicals: [
            {
              title: "Add Debug Logging",
              instructions:
                "Log the inputs and result of an addition function.",
              starterCode:
                "function add(a, b) {\n  // Add debugging.\n  return a + b;\n}",
              solution:
                "function add(a, b) {\n  console.log(\"Inputs:\", a, b);\n  const result = a + b;\n  console.log(\"Result:\", result);\n  return result;\n}",
              checks: [
                { type: "contains", value: "console.log" },
                { type: "contains", value: "result" },
              ],
            },
            {
              title: "Use console.assert",
              instructions:
                "Verify that add(2, 3) returns 5.",
              starterCode:
                "function add(a, b) {\n  return a + b;\n}\n\n// Add assertion.",
              solution:
                "function add(a, b) {\n  return a + b;\n}\n\nconsole.assert(add(2, 3) === 5);",
              checks: [
                { type: "contains", value: "console.assert" },
              ],
            },
            {
              title: "Use debugger",
              instructions:
                "Place a debugger statement before returning a result.",
              starterCode:
                "function calculateTotal(price, quantity) {\n  const total = price * quantity;\n  // Pause here.\n  return total;\n}",
              solution:
                "function calculateTotal(price, quantity) {\n  const total = price * quantity;\n  debugger;\n  return total;\n}",
              checks: [
                { type: "contains", value: "debugger" },
              ],
            },
            {
              title: "Test Validation Logic",
              instructions:
                "Assert that an empty username is rejected.",
              starterCode:
                'function valid(username) {\n  return username.trim() !== "";\n}\n\n// Add assertion.',
              solution:
                'function valid(username) {\n  return username.trim() !== "";\n}\n\nconsole.assert(valid("") === false);',
              checks: [
                { type: "contains", value: "console.assert" },
                { type: "contains", value: "=== false" },
              ],
            },
            {
              title: "Test Multiple Cases",
              instructions:
                "Test an age validation function with two cases.",
              starterCode:
                "function isAdult(age) {\n  return age >= 18;\n}\n\n// Add tests.",
              solution:
                "function isAdult(age) {\n  return age >= 18;\n}\n\nconsole.assert(isAdult(21) === true);\nconsole.assert(isAdult(15) === false);",
              checks: [
                { type: "contains", value: "isAdult(21)" },
                { type: "contains", value: "isAdult(15)" },
              ],
            },
            {
              title: "Debug API Data",
              instructions:
                "Log the response data before processing it.",
              starterCode:
                "async function load() {\n  const response = await fetch('/api/users');\n  const data = await response.json();\n  // Debug data.\n}",
              solution:
                "async function load() {\n  const response = await fetch('/api/users');\n  const data = await response.json();\n  console.log(\"API data:\", data);\n  return data;\n}",
              checks: [
                { type: "contains", value: "console.log" },
                { type: "contains", value: "data" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is debugging?",
              answer: "Finding and fixing incorrect program behavior.",
            },
            {
              question: "What does console.log help with?",
              answer: "Inspecting values and program flow during development.",
            },
            {
              question: "What does debugger do?",
              answer: "It can pause execution when developer tools are open.",
            },
            {
              question: "What is a test?",
              answer: "Code that verifies expected behavior.",
            },
            {
              question: "Why test reusable functions?",
              answer: "To detect regressions and verify expected behavior.",
            },
            {
              question: "Should tests replace debugging?",
              answer: "No, testing and debugging solve related but different problems.",
            },
          ],
        }),
      ],
    },

    {
      id: "advanced",
      name: "Advanced",
      description:
        "Understand deeper JavaScript behavior and begin building applications with React.",

      topics: [
        makeTopic({
          id: "scope-closures",
          title: "Scope & Closures",
          description:
            "Understand lexical scope and how closures retain access to surrounding variables.",

          explanation:
            "Scope determines where variables can be accessed. A closure occurs when a function retains access to variables from its surrounding lexical environment.",

          why:
            "Closures are fundamental to callbacks, private state, factories, React hooks, and many JavaScript patterns.",

          how:
            "When an inner function references variables from an outer function, JavaScript retains access to those variables even after the outer function has returned.",

          syntax:
            'function createCounter() {\n  let count = 0;\n  return () => ++count;\n}',

          syntaxExplanation:
            "The returned function closes over `count`, allowing it to access and update that variable later.",

          examples:
            'const counter = createCounter();\nconsole.log(counter());\nconsole.log(counter());',

          when:
            "Use closures for encapsulated state, callbacks, function factories, memoization, and controlled access to data.",

          mistakes:
            "Avoid unintentionally retaining large objects or creating complicated nested closures that make code difficult to understand.",

          realWorld:
            "Closures appear in event handlers, React hooks, callbacks, debouncing, factories, and stateful utilities.",

          practicals: [
            {
              title: "Create a Counter Closure",
              instructions:
                "Create a function that returns a counter function.",
              starterCode:
                "function createCounter() {\n  // Create private count.\n}",
              solution:
                "function createCounter() {\n  let count = 0;\n  return () => ++count;\n}\n\nconst counter = createCounter();\nconsole.log(counter());\nconsole.log(counter());",
              checks: [
                { type: "contains", value: "let count" },
                { type: "contains", value: "return ()" },
              ],
            },
            {
              title: "Create a Greeting Factory",
              instructions:
                "Create a function that remembers a name.",
              starterCode:
                "function createGreeting(name) {\n  // Return greeting function.\n}",
              solution:
                'function createGreeting(name) {\n  return () => `Hello, ${name}!`;\n}\n\nconst greetRahul = createGreeting("Rahul");\nconsole.log(greetRahul());',
              checks: [
                { type: "contains", value: "return ()" },
                { type: "contains", value: "${name}" },
              ],
            },
            {
              title: "Create Private State",
              instructions:
                "Create a wallet with private balance.",
              starterCode:
                "function createWallet() {\n  // Create private balance.\n}",
              solution:
                'function createWallet() {\n  let balance = 0;\n\n  return {\n    deposit(amount) {\n      balance += amount;\n    },\n    getBalance() {\n      return balance;\n    }\n  };\n}',
              checks: [
                { type: "contains", value: "let balance" },
                { type: "contains", value: "getBalance" },
              ],
            },
            {
              title: "Create a Multiplier",
              instructions:
                "Return a function that multiplies numbers by a fixed factor.",
              starterCode:
                "function createMultiplier(factor) {\n  // Return function.\n}",
              solution:
                "function createMultiplier(factor) {\n  return number => number * factor;\n}\n\nconst double = createMultiplier(2);\nconsole.log(double(5));",
              checks: [
                { type: "contains", value: "factor" },
                { type: "contains", value: "number * factor" },
              ],
            },
            {
              title: "Create a Logger Factory",
              instructions:
                "Create a logger that remembers a prefix.",
              starterCode:
                "function createLogger(prefix) {\n  // Return logger.\n}",
              solution:
                'function createLogger(prefix) {\n  return message => console.log(`[${prefix}] ${message}`);\n}\n\nconst logger = createLogger("API");\nlogger("Request completed");',
              checks: [
                { type: "contains", value: "prefix" },
                { type: "contains", value: "message" },
              ],
            },
            {
              title: "Create a Sequence Generator",
              instructions:
                "Create a closure that generates increasing IDs.",
              starterCode:
                "function createIdGenerator() {\n  // Create private ID.\n}",
              solution:
                "function createIdGenerator() {\n  let id = 0;\n  return () => ++id;\n}\n\nconst nextId = createIdGenerator();\nconsole.log(nextId());\nconsole.log(nextId());",
              checks: [
                { type: "contains", value: "let id" },
                { type: "contains", value: "++id" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is scope?",
              answer: "The region where a variable can be accessed.",
            },
            {
              question: "What is a closure?",
              answer: "A function retaining access to its surrounding lexical variables.",
            },
            {
              question: "Why are closures useful?",
              answer: "They allow private state and reusable function factories.",
            },
            {
              question: "Can a closure outlive its outer function?",
              answer: "Yes, its referenced variables can remain accessible.",
            },
            {
              question: "Where do closures appear in React?",
              answer: "Hooks, callbacks, event handlers, and component logic.",
            },
            {
              question: "What should closures avoid?",
              answer: "Unnecessary complexity and unintended retention of large data.",
            },
          ],
        }),

        makeTopic({
          id: "higher-order-functions",
          title: "Higher-Order Functions",
          description:
            "Use functions that accept or return other functions.",

          explanation:
            "A higher-order function receives a function as an argument, returns a function, or both.",

          why:
            "Higher-order functions allow reusable behavior and are central to array methods, functional patterns, middleware, and React utilities.",

          how:
            "JavaScript treats functions as values, so they can be passed, stored, returned, and composed.",

          syntax:
            "function apply(value, transform) {\n  return transform(value);\n}",

          syntaxExplanation:
            "The transform function is passed into apply and executed with the supplied value.",

          examples:
            "const double = value => value * 2;\nconsole.log(apply(5, double));",

          when:
            "Use higher-order functions for reusable transformations, callbacks, middleware, and functional composition.",

          mistakes:
            "Avoid overly abstract utilities that make simple code harder to understand.",

          realWorld:
            "Array methods, React event handlers, middleware systems, and reusable utility functions use higher-order functions.",

          practicals: [
            {
              title: "Create apply",
              instructions:
                "Create a function that applies a transformation to a value.",
              starterCode:
                "function apply(value, transform) {\n  // Apply transform.\n}",
              solution:
                "function apply(value, transform) {\n  return transform(value);\n}\n\nconsole.log(apply(5, number => number * 2));",
              checks: [
                { type: "contains", value: "transform(value)" },
              ],
            },
            {
              title: "Create a Filter Helper",
              instructions:
                "Create a function that filters an array using a predicate.",
              starterCode:
                "function select(items, predicate) {\n  // Return filtered items.\n}",
              solution:
                "function select(items, predicate) {\n  return items.filter(predicate);\n}",
              checks: [
                { type: "contains", value: "filter(predicate)" },
              ],
            },
            {
              title: "Create a Logger Wrapper",
              instructions:
                "Create a higher-order function that logs before calling another function.",
              starterCode:
                "function withLogging(fn) {\n  // Return wrapped function.\n}",
              solution:
                'function withLogging(fn) {\n  return (...args) => {\n    console.log("Calling function");\n    return fn(...args);\n  };\n}',
              checks: [
                { type: "contains", value: "...args" },
                { type: "contains", value: "fn(...args)" },
              ],
            },
            {
              title: "Create a Multiplier Function",
              instructions:
                "Return a function that multiplies by a fixed value.",
              starterCode:
                "function multiplier(factor) {\n  // Return function.\n}",
              solution:
                "function multiplier(factor) {\n  return value => value * factor;\n}",
              checks: [
                { type: "contains", value: "return value" },
                { type: "contains", value: "factor" },
              ],
            },
            {
              title: "Transform Names",
              instructions:
                "Use map with a function to convert names to uppercase.",
              starterCode:
                'const names = ["rahul", "anil"];\n\n// Transform names.',
              solution:
                'const names = ["rahul", "anil"];\nconst upper = names.map(name => name.toUpperCase());\nconsole.log(upper);',
              checks: [
                { type: "contains", value: "map" },
                { type: "contains", value: "toUpperCase" },
              ],
            },
            {
              title: "Compose Two Functions",
              instructions:
                "Create a function that applies two transformations in sequence.",
              starterCode:
                "function compose(first, second) {\n  // Compose functions.\n}",
              solution:
                "function compose(first, second) {\n  return value => second(first(value));\n}\n\nconst doubleThenAdd = compose(value => value * 2, value => value + 10);\nconsole.log(doubleThenAdd(5));",
              checks: [
                { type: "contains", value: "second(first(value))" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is a higher-order function?",
              answer: "A function that accepts or returns another function.",
            },
            {
              question: "Are functions values in JavaScript?",
              answer: "Yes, functions can be stored, passed, and returned.",
            },
            {
              question: "Is map higher-order?",
              answer: "Yes, map accepts a callback function.",
            },
            {
              question: "Why use higher-order functions?",
              answer: "They allow reusable and composable behavior.",
            },
            {
              question: "What is function composition?",
              answer: "Combining functions so one function's output becomes another's input.",
            },
            {
              question: "Where are they common?",
              answer: "Array methods, middleware, utilities, and React patterns.",
            },
          ],
        }),

        makeTopic({
          id: "event-loop-async-architecture",
          title: "Event Loop & Async JavaScript",
          description:
            "Understand the call stack, task queue, microtasks, and asynchronous execution.",

          explanation:
            "JavaScript uses a single main execution thread in typical browser environments. The event loop coordinates synchronous execution with asynchronous callbacks and promise reactions.",

          why:
            "Understanding asynchronous execution helps developers avoid blocking the UI and correctly reason about promises, timers, and API calls.",

          how:
            "Synchronous code runs on the call stack. Browser APIs handle asynchronous work. Completed callbacks are scheduled and the event loop coordinates when they can execute.",

          syntax:
            'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nconsole.log("C");',

          syntaxExplanation:
            "The synchronous statements execute first. The timer callback runs later after the current stack is clear.",

          examples:
            'console.log("Start");\nPromise.resolve().then(() => console.log("Promise"));\nconsole.log("End");',

          when:
            "Use this knowledge when debugging asynchronous behavior, optimizing UI responsiveness, and understanding promise execution order.",

          mistakes:
            "Do not assume setTimeout(0) executes immediately or confuse promise microtasks with timer tasks.",

          realWorld:
            "API requests, timers, browser events, React updates, animations, and asynchronous services depend on the JavaScript event model.",

          practicals: [
            {
              title: "Predict Timer Order",
              instructions:
                "Write code that demonstrates synchronous code executing before a timer.",
              starterCode:
                '// Add logs around a setTimeout.',
              solution:
                'console.log("Start");\nsetTimeout(() => console.log("Timer"), 0);\nconsole.log("End");',
              checks: [
                { type: "contains", value: "setTimeout" },
                { type: "contains", value: '"End"' },
              ],
            },
            {
              title: "Observe Promise Order",
              instructions:
                "Create a promise callback between two synchronous logs.",
              starterCode:
                "// Add synchronous and promise logs.",
              solution:
                'console.log("Start");\nPromise.resolve().then(() => console.log("Promise"));\nconsole.log("End");',
              checks: [
                { type: "contains", value: "Promise.resolve" },
                { type: "contains", value: '"End"' },
              ],
            },
            {
              title: "Create a Delayed Task",
              instructions:
                "Schedule a task for later while printing an immediate message.",
              starterCode:
                "// Add asynchronous task.",
              solution:
                'setTimeout(() => console.log("Later"), 100);\nconsole.log("Immediately");',
              checks: [
                { type: "contains", value: "setTimeout" },
                { type: "contains", value: '"Immediately"' },
              ],
            },
            {
              title: "Combine Promise and Timer",
              instructions:
                "Create both a promise callback and timer callback.",
              starterCode:
                "// Compare execution order.",
              solution:
                'setTimeout(() => console.log("Timer"), 0);\nPromise.resolve().then(() => console.log("Promise"));\nconsole.log("Sync");',
              checks: [
                { type: "contains", value: "setTimeout" },
                { type: "contains", value: "Promise.resolve" },
              ],
            },
            {
              title: "Avoid Blocking Work",
              instructions:
                "Create a function that uses a timer rather than pretending a long task is asynchronous.",
              starterCode:
                "function loadData(callback) {\n  // Simulate async work.\n}",
              solution:
                'function loadData(callback) {\n  setTimeout(() => callback("Data loaded"), 100);\n}\n\nloadData(data => console.log(data));',
              checks: [
                { type: "contains", value: "setTimeout" },
                { type: "contains", value: "callback" },
              ],
            },
            {
              title: "Build an Async Workflow",
              instructions:
                "Use a promise to represent delayed application work.",
              starterCode:
                "// Create async workflow.",
              solution:
                'function loadDashboard() {\n  return new Promise(resolve => {\n    setTimeout(() => resolve("Dashboard data"), 100);\n  });\n}\n\nloadDashboard().then(data => console.log(data));',
              checks: [
                { type: "contains", value: "new Promise" },
                { type: "contains", value: ".then" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is the call stack?",
              answer: "The structure used to track currently executing JavaScript functions.",
            },
            {
              question: "What does the event loop coordinate?",
              answer: "Execution of asynchronous callbacks with the main JavaScript execution.",
            },
            {
              question: "Does setTimeout(0) run immediately?",
              answer: "No, its callback is scheduled for later.",
            },
            {
              question: "When do synchronous statements run?",
              answer: "They run as part of the current call stack.",
            },
            {
              question: "Why is this important for UI?",
              answer: "Blocking the main thread can make interfaces unresponsive.",
            },
            {
              question: "What is a microtask?",
              answer: "A high-priority asynchronous callback category used by promises.",
            },
          ],
        }),

        makeTopic({
          id: "classes-prototypes",
          title: "Classes & Prototypes",
          description:
            "Understand classes, constructors, methods, inheritance, and JavaScript's prototype model.",

          explanation:
            "JavaScript classes provide syntax for creating objects with shared behavior. Under the hood, JavaScript uses prototypes for inheritance and property lookup.",

          why:
            "Classes can model domain entities and are useful when object-oriented design fits the problem.",

          how:
            "A class defines a constructor and methods. Instances are created with new and inherit methods through the class prototype.",

          syntax:
            'class User {\n  constructor(name) {\n    this.name = name;\n  }\n\n  greet() {\n    return `Hello ${this.name}`;\n  }\n}',

          syntaxExplanation:
            "`constructor` initializes an instance. Methods are defined on the class prototype and can be called by instances.",

          examples:
            'const user = new User("Rahul");\nconsole.log(user.greet());',

          when:
            "Use classes when modeling entities with shared behavior or when working with libraries that use class-based APIs.",

          mistakes:
            "Do not use classes automatically when simple functions and objects are clearer. Also understand how `this` behaves.",

          realWorld:
            "Classes appear in SDKs, browser APIs, backend libraries, domain models, and object-oriented JavaScript systems.",

          practicals: [
            {
              title: "Create a User Class",
              instructions:
                "Create a User class with a name property.",
              starterCode:
                "class User {\n  // Add constructor.\n}",
              solution:
                'class User {\n  constructor(name) {\n    this.name = name;\n  }\n}\n\nconst user = new User("Rahul");\nconsole.log(user.name);',
              checks: [
                { type: "contains", value: "class User" },
                { type: "contains", value: "constructor" },
              ],
            },
            {
              title: "Add a Method",
              instructions:
                "Add a greet method to the User class.",
              starterCode:
                'class User {\n  constructor(name) {\n    this.name = name;\n  }\n\n  // Add greet.\n}',
              solution:
                'class User {\n  constructor(name) {\n    this.name = name;\n  }\n\n  greet() {\n    return `Hello ${this.name}`;\n  }\n}',
              checks: [
                { type: "contains", value: "greet()" },
                { type: "contains", value: "this.name" },
              ],
            },
            {
              title: "Create a Product Class",
              instructions:
                "Create a Product class with name and price.",
              starterCode:
                "class Product {\n  // Add constructor.\n}",
              solution:
                'class Product {\n  constructor(name, price) {\n    this.name = name;\n    this.price = price;\n  }\n}',
              checks: [
                { type: "contains", value: "this.name" },
                { type: "contains", value: "this.price" },
              ],
            },
            {
              title: "Add a Price Method",
              instructions:
                "Add a method that calculates discounted price.",
              starterCode:
                "class Product {\n  constructor(price) {\n    this.price = price;\n  }\n\n  // Add discount method.\n}",
              solution:
                "class Product {\n  constructor(price) {\n    this.price = price;\n  }\n\n  discountedPrice(percent) {\n    return this.price - this.price * (percent / 100);\n  }\n}",
              checks: [
                { type: "contains", value: "discountedPrice" },
                { type: "contains", value: "this.price" },
              ],
            },
            {
              title: "Create Inheritance",
              instructions:
                "Create an Admin class that extends User.",
              starterCode:
                "class User {\n  constructor(name) {\n    this.name = name;\n  }\n}\n\n// Create Admin.",
              solution:
                'class User {\n  constructor(name) {\n    this.name = name;\n  }\n}\n\nclass Admin extends User {\n  isAdmin() {\n    return true;\n  }\n}',
              checks: [
                { type: "contains", value: "extends User" },
                { type: "contains", value: "isAdmin" },
              ],
            },
            {
              title: "Use super",
              instructions:
                "Create a Developer class that calls the parent constructor.",
              starterCode:
                "class User {\n  constructor(name) {\n    this.name = name;\n  }\n}\n\nclass Developer extends User {\n  // Add constructor.\n}",
              solution:
                'class User {\n  constructor(name) {\n    this.name = name;\n  }\n}\n\nclass Developer extends User {\n  constructor(name, skill) {\n    super(name);\n    this.skill = skill;\n  }\n}',
              checks: [
                { type: "contains", value: "super(name)" },
                { type: "contains", value: "this.skill" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does class provide?",
              answer: "Syntax for defining object creation and shared behavior.",
            },
            {
              question: "What does constructor do?",
              answer: "Initializes a new class instance.",
            },
            {
              question: "What does new do?",
              answer: "Creates an instance from a constructor or class.",
            },
            {
              question: "What is a prototype?",
              answer: "An object used for inherited property and method lookup.",
            },
            {
              question: "What does extends do?",
              answer: "Creates class inheritance.",
            },
            {
              question: "What does super do?",
              answer: "Calls the parent class constructor or method.",
            },
          ],
        }),

        makeTopic({
          id: "functional-programming-patterns",
          title: "Functional Programming Patterns",
          description:
            "Apply immutability, pure functions, composition, and declarative data transformations.",

          explanation:
            "Functional programming treats functions as reusable transformations and encourages predictable behavior with fewer side effects.",

          why:
            "Functional patterns make data transformations easier to reason about and work especially well with modern frontend development.",

          how:
            "Pure functions depend on their inputs and return outputs without changing external state. Immutable transformations create new values instead of modifying existing ones.",

          syntax:
            "const addTax = price => price * 1.1;\nconst totals = prices.map(addTax);",

          syntaxExplanation:
            "The function transforms its input and returns a new value. Array methods compose these transformations over collections.",

          examples:
            'const activeNames = users\n  .filter(user => user.active)\n  .map(user => user.name);',

          when:
            "Use functional patterns for data transformation, React state updates, utilities, and predictable business logic.",

          mistakes:
            "Do not force functional patterns where simple imperative code is clearer. Avoid hidden side effects inside transformation functions.",

          realWorld:
            "React applications heavily use immutable state updates, pure rendering logic, map/filter/reduce, and composable utilities.",

          practicals: [
            {
              title: "Create a Pure Function",
              instructions:
                "Create a pure function that adds tax to a price.",
              starterCode:
                "// Create addTax.",
              solution:
                "const addTax = price => price * 1.1;\nconsole.log(addTax(1000));",
              checks: [
                { type: "contains", value: "addTax" },
                { type: "contains", value: "price * 1.1" },
              ],
            },
            {
              title: "Transform with map",
              instructions:
                "Create a new array containing doubled values.",
              starterCode:
                "const numbers = [1, 2, 3];\n\n// Transform.",
              solution:
                "const numbers = [1, 2, 3];\nconst doubled = numbers.map(number => number * 2);\nconsole.log(doubled);",
              checks: [
                { type: "contains", value: "map" },
              ],
            },
            {
              title: "Filter Without Mutation",
              instructions:
                "Create a new array containing active users.",
              starterCode:
                "const users = [{ active: true }, { active: false }];\n\n// Filter.",
              solution:
                "const users = [{ active: true }, { active: false }];\nconst activeUsers = users.filter(user => user.active);\nconsole.log(activeUsers);",
              checks: [
                { type: "contains", value: "filter" },
                { type: "contains", value: "activeUsers" },
              ],
            },
            {
              title: "Immutable Object Update",
              instructions:
                "Create a new object with an updated role.",
              starterCode:
                'const user = { name: "Rahul", role: "Developer" };\n\n// Update immutably.',
              solution:
                'const user = { name: "Rahul", role: "Developer" };\nconst updatedUser = { ...user, role: "Full Stack Developer" };\nconsole.log(updatedUser);',
              checks: [
                { type: "contains", value: "...user" },
                { type: "contains", value: "updatedUser" },
              ],
            },
            {
              title: "Compose Transformations",
              instructions:
                "Filter active users and then map their names.",
              starterCode:
                "const users = [\n  { name: \"Rahul\", active: true },\n  { name: \"Anil\", active: false }\n];\n\n// Compose operations.",
              solution:
                'const users = [\n  { name: "Rahul", active: true },\n  { name: "Anil", active: false }\n];\n\nconst names = users\n  .filter(user => user.active)\n  .map(user => user.name);\n\nconsole.log(names);',
              checks: [
                { type: "contains", value: "filter" },
                { type: "contains", value: "map" },
              ],
            },
            {
              title: "Build a Total Function",
              instructions:
                "Create a pure function that totals an array of prices.",
              starterCode:
                "function total(prices) {\n  // Calculate total without mutation.\n}",
              solution:
                "function total(prices) {\n  return prices.reduce((sum, price) => sum + price, 0);\n}\n\nconsole.log(total([100, 200, 300]));",
              checks: [
                { type: "contains", value: "reduce" },
                { type: "contains", value: "return" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is a pure function?",
              answer: "A function whose result depends only on its inputs without external side effects.",
            },
            {
              question: "What is immutability?",
              answer: "Creating new values instead of modifying existing data.",
            },
            {
              question: "Why is immutability useful in React?",
              answer: "It makes state changes predictable and easier to detect.",
            },
            {
              question: "What is composition?",
              answer: "Combining smaller functions or transformations into larger behavior.",
            },
            {
              question: "Does map mutate the original array?",
              answer: "No, map returns a new array.",
            },
            {
              question: "Why avoid unnecessary side effects?",
              answer: "They make behavior harder to reason about and test.",
            },
          ],
        }),

        makeTopic({
          id: "javascript-performance-memory",
          title: "JavaScript Performance & Memory",
          description:
            "Understand efficient JavaScript execution, memory usage, rendering costs, and practical optimization.",

          explanation:
            "Performance involves reducing unnecessary computation, avoiding excessive allocations, managing event handlers, and keeping the main thread responsive.",

          why:
            "Slow JavaScript can make applications feel unresponsive and increase resource usage.",

          how:
            "Performance improves through appropriate algorithms, avoiding unnecessary work, efficient data processing, and reducing expensive UI updates.",

          syntax:
            'const result = items.filter(item => item.active);\n// Process only the data that is needed.',

          syntaxExplanation:
            "Good performance often comes from reducing unnecessary operations rather than applying premature micro-optimizations.",

          examples:
            "Cache expensive results when appropriate, avoid repeated DOM queries, use efficient data structures, and batch expensive work.",

          when:
            "Optimize after identifying actual bottlenecks using browser developer tools and profiling rather than guessing.",

          mistakes:
            "Avoid premature optimization, unnecessary memoization, huge synchronous loops, and retaining references to data that is no longer needed.",

          realWorld:
            "Large dashboards, search interfaces, data-heavy applications, animations, and React applications benefit from careful performance engineering.",

          practicals: [
            {
              title: "Avoid Repeated Calculation",
              instructions:
                "Calculate a value once and reuse it.",
              starterCode:
                "const price = 1000;\nconst quantity = 5;\n\n// Calculate total once.",
              solution:
                "const price = 1000;\nconst quantity = 5;\nconst total = price * quantity;\nconsole.log(total);\nconsole.log(total + 100);",
              checks: [
                { type: "contains", value: "const total" },
              ],
            },
            {
              title: "Filter Before Mapping",
              instructions:
                "Filter active users before transforming their names.",
              starterCode:
                "const users = [\n  { name: \"A\", active: true },\n  { name: \"B\", active: false }\n];\n\n// Optimize processing.",
              solution:
                'const users = [\n  { name: "A", active: true },\n  { name: "B", active: false }\n];\n\nconst names = users\n  .filter(user => user.active)\n  .map(user => user.name);',
              checks: [
                { type: "contains", value: "filter" },
                { type: "contains", value: "map" },
              ],
            },
            {
              title: "Debounce Search Concept",
              instructions:
                "Create a simple debounce utility that delays a function.",
              starterCode:
                "function debounce(fn, delay) {\n  // Implement debounce.\n}",
              solution:
                "function debounce(fn, delay) {\n  let timer;\n\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}",
              checks: [
                { type: "contains", value: "clearTimeout" },
                { type: "contains", value: "setTimeout" },
              ],
            },
            {
              title: "Avoid Unnecessary DOM Queries",
              instructions:
                "Select an element once and reuse the reference.",
              starterCode:
                '// Select "#title" once.',
              solution:
                'const title = document.querySelector("#title");\ntitle.textContent = "Updated";\ntitle.classList.add("active");',
              checks: [
                { type: "contains", value: "querySelector" },
                { type: "contains", value: "title" },
              ],
            },
            {
              title: "Process Large Data Carefully",
              instructions:
                "Process only records that meet a condition.",
              starterCode:
                "const records = [1, 2, 3, 4, 5, 6];\n\n// Keep even records.",
              solution:
                "const records = [1, 2, 3, 4, 5, 6];\nconst even = records.filter(value => value % 2 === 0);\nconsole.log(even);",
              checks: [
                { type: "contains", value: "filter" },
                { type: "contains", value: "% 2" },
              ],
            },
            {
              title: "Measure Execution",
              instructions:
                "Use performance.now to measure a simple operation.",
              starterCode:
                "// Measure execution time.",
              solution:
                'const start = performance.now();\n\nfor (let i = 0; i < 100000; i++) {\n  Math.sqrt(i);\n}\n\nconst end = performance.now();\nconsole.log(end - start);',
              checks: [
                { type: "contains", value: "performance.now" },
                { type: "contains", value: "end - start" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is performance optimization?",
              answer: "Reducing unnecessary work and resource usage while maintaining correct behavior.",
            },
            {
              question: "What is premature optimization?",
              answer: "Optimizing without evidence that a real bottleneck exists.",
            },
            {
              question: "Why profile applications?",
              answer: "To identify actual performance bottlenecks.",
            },
            {
              question: "What can cause UI blocking?",
              answer: "Long synchronous JavaScript tasks on the main thread.",
            },
            {
              question: "What is debouncing useful for?",
              answer: "Reducing frequent function execution such as search input handling.",
            },
            {
              question: "Why avoid unnecessary allocations?",
              answer: "They increase memory usage and garbage-collection work.",
            },
          ],
        }),

        makeTopic({
          id: "react-fundamentals-jsx",
          title: "React Fundamentals & JSX",
          description:
            "Understand React, components, JSX, rendering, and the basic React application model.",

          explanation:
            "React is a JavaScript library for building user interfaces from reusable components. JSX is syntax that allows JavaScript code to describe UI structures.",

          why:
            "React helps developers build complex interfaces from reusable, composable components while managing UI state and updates.",

          how:
            "React components return UI descriptions. React uses those descriptions to update the browser interface when relevant data changes.",

          syntax:
            'function Welcome() {\n  return <h1>Hello React</h1>;\n}',

          syntaxExplanation:
            "A function component returns JSX. JSX resembles HTML but is part of JavaScript syntax and is transformed by the build system.",

          examples:
            'function Profile() {\n  const name = "Rahul";\n  return <h2>Welcome, {name}</h2>;\n}',

          when:
            "Use React for interactive web interfaces that benefit from reusable components and declarative UI development.",

          mistakes:
            "Avoid treating JSX as plain HTML, forgetting component capitalization, and placing invalid JavaScript expressions directly into JSX.",

          realWorld:
            "React is used for dashboards, SaaS products, e-commerce applications, admin panels, portfolios, and large web applications.",

          practicals: [
            {
              title: "Create a React Component",
              instructions:
                "Create a component that returns a heading.",
              starterCode:
                "function Welcome() {\n  // Return JSX.\n}",
              solution:
                "function Welcome() {\n  return <h1>Hello React</h1>;\n}",
              checks: [
                { type: "contains", value: "function Welcome" },
                { type: "contains", value: "return" },
              ],
            },
            {
              title: "Render a Variable",
              instructions:
                "Display a variable inside JSX.",
              starterCode:
                'function Profile() {\n  const name = "Rahul";\n  // Return JSX.\n}',
              solution:
                'function Profile() {\n  const name = "Rahul";\n  return <h2>Welcome, {name}</h2>;\n}',
              checks: [
                { type: "contains", value: "{name}" },
              ],
            },
            {
              title: "Create a Card",
              instructions:
                "Create JSX containing a title and description.",
              starterCode:
                "function Card() {\n  // Return card JSX.\n}",
              solution:
                'function Card() {\n  return (\n    <article>\n      <h2>JavaScript</h2>\n      <p>Build interactive applications.</p>\n    </article>\n  );\n}',
              checks: [
                { type: "contains", value: "<article>" },
                { type: "contains", value: "<p>" },
              ],
            },
            {
              title: "Use a Conditional",
              instructions:
                "Display a different message based on login state.",
              starterCode:
                "function App() {\n  const loggedIn = true;\n  // Return conditional UI.\n}",
              solution:
                'function App() {\n  const loggedIn = true;\n  return <h1>{loggedIn ? "Dashboard" : "Login"}</h1>;\n}',
              checks: [
                { type: "contains", value: "?" },
                { type: "contains", value: "Dashboard" },
              ],
            },
            {
              title: "Render a List",
              instructions:
                "Render an array of skills using map.",
              starterCode:
                'function Skills() {\n  const skills = ["JavaScript", "React"];\n  // Render list.\n}',
              solution:
                'function Skills() {\n  const skills = ["JavaScript", "React"];\n  return (\n    <ul>\n      {skills.map(skill => <li key={skill}>{skill}</li>)}\n    </ul>\n  );\n}',
              checks: [
                { type: "contains", value: ".map" },
                { type: "contains", value: "key={skill}" },
              ],
            },
            {
              title: "Build a Profile Component",
              instructions:
                "Create a reusable profile component with name and role variables.",
              starterCode:
                "function Profile() {\n  const name = \"Rahul\";\n  const role = \"Developer\";\n  // Return profile.\n}",
              solution:
                'function Profile() {\n  const name = "Rahul";\n  const role = "Developer";\n\n  return (\n    <section>\n      <h2>{name}</h2>\n      <p>{role}</p>\n    </section>\n  );\n}',
              checks: [
                { type: "contains", value: "{name}" },
                { type: "contains", value: "{role}" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is React?",
              answer: "A JavaScript library for building user interfaces.",
            },
            {
              question: "What is JSX?",
              answer: "Syntax that lets JavaScript describe UI structures.",
            },
            {
              question: "What is a component?",
              answer: "A reusable unit of UI and its associated behavior.",
            },
            {
              question: "How do you place JavaScript in JSX?",
              answer: "Use curly braces around JavaScript expressions.",
            },
            {
              question: "Why are component names capitalized?",
              answer: "Capitalization distinguishes React components from HTML elements.",
            },
            {
              question: "Why use React?",
              answer: "To build reusable and interactive component-based interfaces.",
            },
          ],
        }),

        makeTopic({
          id: "react-components-props-state",
          title: "React Components, Props & State",
          description:
            "Build reusable components and understand data flow through props and state.",

          explanation:
            "React components can receive data through props and manage changing local data using state.",

          why:
            "Props enable component reuse and communication, while state allows components to respond to user interaction and changing data.",

          how:
            "A parent component passes props to a child. State updates trigger React to render the component again with the new state.",

          syntax:
            'function UserCard({ name }) {\n  return <h2>{name}</h2>;\n}',

          syntaxExplanation:
            "Props are values passed into a component. State is internal component data managed using React state APIs such as useState.",

          examples:
            'function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}',

          when:
            "Use props for component inputs and state for data that changes because of interaction or application behavior.",

          mistakes:
            "Do not mutate state directly, confuse props with state, or place state unnecessarily high or low in the component tree.",

          realWorld:
            "Forms, dashboards, counters, menus, user profiles, shopping carts, and interactive React pages use props and state.",

          practicals: [
            {
              title: "Create a Props Component",
              instructions:
                "Create a component that receives a name prop.",
              starterCode:
                "function UserCard({ name }) {\n  // Return name.\n}",
              solution:
                "function UserCard({ name }) {\n  return <h2>{name}</h2>;\n}",
              checks: [
                { type: "contains", value: "{ name }" },
                { type: "contains", value: "{name}" },
              ],
            },
            {
              title: "Create Counter State",
              instructions:
                "Create a counter using useState.",
              starterCode:
                "function Counter() {\n  // Add state.\n}",
              solution:
                'import { useState } from "react";\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}',
              checks: [
                { type: "contains", value: "useState" },
                { type: "contains", value: "setCount" },
              ],
            },
            {
              title: "Pass a Role Prop",
              instructions:
                "Create a component that receives name and role props.",
              starterCode:
                "function Profile({ name, role }) {\n  // Return profile.\n}",
              solution:
                'function Profile({ name, role }) {\n  return <p>{name} - {role}</p>;\n}',
              checks: [
                { type: "contains", value: "{name}" },
                { type: "contains", value: "{role}" },
              ],
            },
            {
              title: "Toggle State",
              instructions:
                "Create a button that toggles a visible state.",
              starterCode:
                "function Toggle() {\n  // Add boolean state.\n}",
              solution:
                'import { useState } from "react";\n\nfunction Toggle() {\n  const [visible, setVisible] = useState(false);\n  return (\n    <button onClick={() => setVisible(!visible)}>\n      {visible ? "Hide" : "Show"}\n    </button>\n  );\n}',
              checks: [
                { type: "contains", value: "useState" },
                { type: "contains", value: "setVisible" },
              ],
            },
            {
              title: "Update Object State",
              instructions:
                "Update a user's role without mutating the existing state object.",
              starterCode:
                "const [user, setUser] = useState({ name: \"Rahul\", role: \"Developer\" });\n\n// Update role.",
              solution:
                'const [user, setUser] = useState({ name: "Rahul", role: "Developer" });\n\nsetUser(current => ({\n  ...current,\n  role: "Full Stack Developer"\n}));',
              checks: [
                { type: "contains", value: "...current" },
                { type: "contains", value: "setUser" },
              ],
            },
            {
              title: "Build a Reusable Card",
              instructions:
                "Create a card component receiving title and description props.",
              starterCode:
                "function Card({ title, description }) {\n  // Return card.\n}",
              solution:
                "function Card({ title, description }) {\n  return (\n    <article>\n      <h2>{title}</h2>\n      <p>{description}</p>\n    </article>\n  );\n}",
              checks: [
                { type: "contains", value: "{title}" },
                { type: "contains", value: "{description}" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What are props?",
              answer: "Inputs passed from a parent component to a child.",
            },
            {
              question: "What is state?",
              answer: "Component data that can change and trigger rendering.",
            },
            {
              question: "Should state be mutated directly?",
              answer: "No, use the state updater.",
            },
            {
              question: "What does useState return?",
              answer: "The current state value and a state update function.",
            },
            {
              question: "Why use props?",
              answer: "To make components reusable and allow data flow.",
            },
            {
              question: "What triggers a state update?",
              answer: "Calling the state updater with a new value or updater function.",
            },
          ],
        }),
      ],
    },

    {
      id: "industry-practical",
      name: "Industry / Practical",
      description:
        "Build, test, organize, integrate, and deploy production-style React applications.",

      topics: [
        makeTopic({
          id: "react-hooks",
          title: "React Hooks",
          description:
            "Use useState, useEffect, useMemo, useCallback, useRef, and custom hooks.",

          explanation:
            "React Hooks are functions that let functional components use state, effects, references, memoization, and other React capabilities.",

          why:
            "Hooks allow components to manage state and side effects while keeping logic reusable and composable.",

          how:
            "Hooks follow React's rules and are called at the top level of functional components or custom hooks.",

          syntax:
            'const [count, setCount] = useState(0);\n\nuseEffect(() => {\n  document.title = `Count: ${count}`;\n}, [count]);',

          syntaxExplanation:
            "useState manages state. useEffect performs side effects after rendering when dependencies change. Other hooks address references and optimization.",

          examples:
            'function Timer() {\n  const [seconds, setSeconds] = useState(0);\n\n  useEffect(() => {\n    const id = setInterval(() => setSeconds(s => s + 1), 1000);\n    return () => clearInterval(id);\n  }, []);\n\n  return <p>{seconds}</p>;\n}',

          when:
            "Use hooks for state, effects, references, derived optimizations, and reusable component logic.",

          mistakes:
            "Do not call hooks conditionally or inside loops. Keep effect dependencies correct and clean up subscriptions or timers.",

          realWorld:
            "Hooks are fundamental to modern React applications for API loading, forms, UI state, timers, browser APIs, and reusable logic.",

          practicals: [
            {
              title: "Use useState",
              instructions:
                "Create a counter using useState.",
              starterCode:
                "function Counter() {\n  // Add state.\n}",
              solution:
                'import { useState } from "react";\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;\n}',
              checks: [
                { type: "contains", value: "useState" },
                { type: "contains", value: "setCount" },
              ],
            },
            {
              title: "Use useEffect",
              instructions:
                "Update the document title when count changes.",
              starterCode:
                "function Counter() {\n  const [count, setCount] = useState(0);\n  // Add effect.\n}",
              solution:
                'useEffect(() => {\n  document.title = `Count: ${count}`;\n}, [count]);',
              checks: [
                { type: "contains", value: "useEffect" },
                { type: "contains", value: "[count]" },
              ],
            },
            {
              title: "Use useRef",
              instructions:
                "Create a ref for an input element.",
              starterCode:
                "function Form() {\n  // Create ref.\n}",
              solution:
                'import { useRef } from "react";\n\nfunction Form() {\n  const inputRef = useRef(null);\n  return <input ref={inputRef} />;\n}',
              checks: [
                { type: "contains", value: "useRef" },
                { type: "contains", value: "ref={inputRef}" },
              ],
            },
            {
              title: "Create Cleanup",
              instructions:
                "Create an effect with a timer and clean it up.",
              starterCode:
                "useEffect(() => {\n  // Add timer and cleanup.\n}, []);",
              solution:
                'useEffect(() => {\n  const id = setInterval(() => console.log("tick"), 1000);\n  return () => clearInterval(id);\n}, []);',
              checks: [
                { type: "contains", value: "setInterval" },
                { type: "contains", value: "clearInterval" },
              ],
            },
            {
              title: "Create a Custom Hook",
              instructions:
                "Create a custom hook for boolean state.",
              starterCode:
                "// Create useToggle.",
              solution:
                'import { useState } from "react";\n\nfunction useToggle(initial = false) {\n  const [value, setValue] = useState(initial);\n  const toggle = () => setValue(current => !current);\n  return [value, toggle];\n}',
              checks: [
                { type: "contains", value: "useToggle" },
                { type: "contains", value: "setValue" },
              ],
            },
            {
              title: "Memoize Derived Data",
              instructions:
                "Use useMemo to calculate a filtered list.",
              starterCode:
                "function Products({ products, search }) {\n  // Create memoized filtering.\n}",
              solution:
                'const filtered = useMemo(() => {\n  return products.filter(product =>\n    product.name.toLowerCase().includes(search.toLowerCase())\n  );\n}, [products, search]);',
              checks: [
                { type: "contains", value: "useMemo" },
                { type: "contains", value: "[products, search]" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What are Hooks?",
              answer: "Functions that provide React features to functional components.",
            },
            {
              question: "What does useEffect handle?",
              answer: "Side effects such as subscriptions, timers, and external synchronization.",
            },
            {
              question: "What does useRef provide?",
              answer: "A persistent mutable reference that does not trigger rendering when changed.",
            },
            {
              question: "Why clean up effects?",
              answer: "To prevent leaks and stale subscriptions or timers.",
            },
            {
              question: "What is a custom hook?",
              answer: "A reusable function that uses React hooks to share stateful logic.",
            },
            {
              question: "When should memoization be used?",
              answer: "When it solves an identified or meaningful performance problem.",
            },
          ],
        }),

        makeTopic({
          id: "react-forms-validation",
          title: "React Forms & Validation",
          description:
            "Build controlled forms, validate input, display errors, and submit data safely.",

          explanation:
            "React forms commonly use component state to represent input values and validation state.",

          why:
            "Forms are central to login, registration, profile editing, search, checkout, and data-entry workflows.",

          how:
            "A controlled input receives its value from state and updates that state through an onChange handler.",

          syntax:
            'const [email, setEmail] = useState("");\n\n<input\n  value={email}\n  onChange={event => setEmail(event.target.value)}\n/>',

          syntaxExplanation:
            "The value prop comes from state. The change handler updates state using the current input value.",

          examples:
            'function LoginForm() {\n  const [email, setEmail] = useState("");\n  const [password, setPassword] = useState("");\n\n  return <form>...</form>;\n}',

          when:
            "Use controlled forms when input state must be validated, displayed, transformed, or submitted to an API.",

          mistakes:
            "Avoid uncontrolled state confusion, missing validation, submitting invalid data, and forgetting to prevent default form submission when appropriate.",

          realWorld:
            "Authentication, registration, contact forms, dashboards, checkout, profile editing, and admin interfaces depend on robust React forms.",

          practicals: [
            {
              title: "Create a Controlled Input",
              instructions:
                "Create a controlled name input using useState.",
              starterCode:
                "function Form() {\n  // Add name state and input.\n}",
              solution:
                'function Form() {\n  const [name, setName] = useState("");\n\n  return (\n    <input\n      value={name}\n      onChange={event => setName(event.target.value)}\n    />\n  );\n}',
              checks: [
                { type: "contains", value: "value={name}" },
                { type: "contains", value: "setName" },
              ],
            },
            {
              title: "Validate Email",
              instructions:
                "Show an error when the email field is empty.",
              starterCode:
                "const [email, setEmail] = useState(\"\");\n\n// Add validation.",
              solution:
                'const emailError = email.trim() === "" ? "Email is required" : "";',
              checks: [
                { type: "contains", value: "email.trim()" },
                { type: "contains", value: "Email is required" },
              ],
            },
            {
              title: "Validate Password",
              instructions:
                "Require a password with at least eight characters.",
              starterCode:
                "const password = \"\";\n\n// Validate password.",
              solution:
                'const passwordError = password.length < 8 ? "Minimum 8 characters" : "";',
              checks: [
                { type: "contains", value: "password.length" },
                { type: "contains", value: "8" },
              ],
            },
            {
              title: "Handle Form Submit",
              instructions:
                "Prevent default submission and log form data.",
              starterCode:
                "function LoginForm() {\n  // Add submit handler.\n}",
              solution:
                'function LoginForm() {\n  const handleSubmit = event => {\n    event.preventDefault();\n    console.log("Submitted");\n  };\n\n  return <form onSubmit={handleSubmit}>Login</form>;\n}',
              checks: [
                { type: "contains", value: "preventDefault" },
                { type: "contains", value: "onSubmit" },
              ],
            },
            {
              title: "Validate Multiple Fields",
              instructions:
                "Validate email and password before allowing submission.",
              starterCode:
                "function validate(email, password) {\n  // Return validation result.\n}",
              solution:
                'function validate(email, password) {\n  return email.trim() !== "" && password.length >= 8;\n}',
              checks: [
                { type: "contains", value: "email.trim()" },
                { type: "contains", value: "password.length" },
              ],
            },
            {
              title: "Build a Registration Form",
              instructions:
                "Create controlled name, email, and password fields.",
              starterCode:
                "function RegisterForm() {\n  // Build the form.\n}",
              solution:
                'function RegisterForm() {\n  const [name, setName] = useState("");\n  const [email, setEmail] = useState("");\n  const [password, setPassword] = useState("");\n\n  return (\n    <form>\n      <input value={name} onChange={e => setName(e.target.value)} />\n      <input value={email} onChange={e => setEmail(e.target.value)} />\n      <input value={password} onChange={e => setPassword(e.target.value)} />\n    </form>\n  );\n}',
              checks: [
                { type: "contains", value: "setName" },
                { type: "contains", value: "setEmail" },
                { type: "contains", value: "setPassword" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is a controlled input?",
              answer: "An input whose value is controlled by React state.",
            },
            {
              question: "What event handles typing?",
              answer: "onChange.",
            },
            {
              question: "Why validate forms?",
              answer: "To prevent invalid data and provide useful user feedback.",
            },
            {
              question: "Why use preventDefault?",
              answer: "To prevent the browser's default form submission when needed.",
            },
            {
              question: "Where should important validation also happen?",
              answer: "On the server, because client validation can be bypassed.",
            },
            {
              question: "What is form state?",
              answer: "React state representing current values and validation information.",
            },
          ],
        }),

        makeTopic({
          id: "react-router",
          title: "React Router",
          description:
            "Build client-side navigation, routes, dynamic paths, links, and nested application pages.",

          explanation:
            "React Router provides routing capabilities for React applications so different URLs can render different components without full page reloads.",

          why:
            "Multi-page-style applications need navigation between dashboards, profiles, products, settings, and other views.",

          how:
            "A router matches the current URL against route definitions and renders the corresponding component.",

          syntax:
            '<Routes>\n  <Route path="/" element={<Home />} />\n  <Route path="/about" element={<About />} />\n</Routes>',

          syntaxExplanation:
            "Routes define URL patterns and the React elements rendered for matching paths. Link and navigation APIs change routes without traditional page reloads.",

          examples:
            '<Link to="/dashboard">Dashboard</Link>',

          when:
            "Use routing for React applications with multiple views or URLs.",

          mistakes:
            "Avoid incorrect paths, missing route nesting, and using normal anchor tags when client-side navigation is preferred.",

          realWorld:
            "SaaS dashboards, admin panels, portfolios, e-commerce applications, and career platforms use routing extensively.",

          practicals: [
            {
              title: "Create a Home Route",
              instructions:
                "Create a route for the home page.",
              starterCode:
                "// Add Routes and Route.",
              solution:
                'import { Routes, Route } from "react-router-dom";\n\n<Routes>\n  <Route path="/" element={<Home />} />\n</Routes>',
              checks: [
                { type: "contains", value: "<Routes>" },
                { type: "contains", value: 'path="/"' },
              ],
            },
            {
              title: "Create Dashboard Route",
              instructions:
                "Add a /dashboard route.",
              starterCode:
                "// Add dashboard route.",
              solution:
                '<Route path="/dashboard" element={<Dashboard />} />',
              checks: [
                { type: "contains", value: 'path="/dashboard"' },
              ],
            },
            {
              title: "Create Navigation Link",
              instructions:
                "Create a Link to the dashboard.",
              starterCode:
                "// Add Link.",
              solution:
                '<Link to="/dashboard">Dashboard</Link>',
              checks: [
                { type: "contains", value: "Link" },
                { type: "contains", value: "/dashboard" },
              ],
            },
            {
              title: "Create Dynamic Route",
              instructions:
                "Create a route containing a dynamic user ID.",
              starterCode:
                "// Add dynamic route.",
              solution:
                '<Route path="/users/:id" element={<UserProfile />} />',
              checks: [
                { type: "contains", value: ":id" },
              ],
            },
            {
              title: "Create Nested Route",
              instructions:
                "Create a settings route under dashboard.",
              starterCode:
                "// Add nested route.",
              solution:
                '<Route path="/dashboard/settings" element={<Settings />} />',
              checks: [
                { type: "contains", value: "/dashboard/settings" },
              ],
            },
            {
              title: "Build Application Routes",
              instructions:
                "Create routes for home, login, dashboard, and profile.",
              starterCode:
                "// Build route configuration.",
              solution:
                '<Routes>\n  <Route path="/" element={<Home />} />\n  <Route path="/login" element={<Login />} />\n  <Route path="/dashboard" element={<Dashboard />} />\n  <Route path="/profile" element={<Profile />} />\n</Routes>',
              checks: [
                { type: "contains", value: "/login" },
                { type: "contains", value: "/dashboard" },
                { type: "contains", value: "/profile" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does React Router provide?",
              answer: "Client-side routing and navigation for React applications.",
            },
            {
              question: "What does Route define?",
              answer: "A URL pattern and the element rendered for it.",
            },
            {
              question: "What does Link do?",
              answer: "Provides client-side navigation between routes.",
            },
            {
              question: "What is a dynamic route?",
              answer: "A route containing a variable URL segment such as :id.",
            },
            {
              question: "Why use client-side routing?",
              answer: "It allows multi-view applications without full page reloads.",
            },
            {
              question: "Where is routing important?",
              answer: "Dashboards, SaaS apps, portfolios, admin panels, and e-commerce sites.",
            },
          ],
        }),

        makeTopic({
          id: "react-api-integration",
          title: "React API Integration",
          description:
            "Connect React components to backend APIs using effects, loading states, errors, and fetched data.",

          explanation:
            "React applications commonly communicate with backend APIs to retrieve and modify application data.",

          why:
            "Real applications need server data rather than relying only on hardcoded frontend values.",

          how:
            "A component can trigger an API request from an effect, store loading/error/data state, and render appropriate UI based on that state.",

          syntax:
            'useEffect(() => {\n  fetch("/api/users")\n    .then(response => response.json())\n    .then(setUsers);\n}, []);',

          syntaxExplanation:
            "The effect runs after rendering. The request returns data asynchronously, which is stored in React state and used for rendering.",

          examples:
            'const [users, setUsers] = useState([]);\nconst [loading, setLoading] = useState(true);',

          when:
            "Use API integration for dashboards, profiles, authentication, products, resumes, portfolios, and any server-backed application.",

          mistakes:
            "Handle loading, errors, cleanup, failed HTTP responses, and changing dependencies carefully.",

          realWorld:
            "DevFolio-style applications use APIs for authentication, resumes, portfolios, AI features, user data, and dashboard information.",

          practicals: [
            {
              title: "Fetch Users in Effect",
              instructions:
                "Load users when the component mounts.",
              starterCode:
                "function Users() {\n  const [users, setUsers] = useState([]);\n  // Add effect.\n}",
              solution:
                'function Users() {\n  const [users, setUsers] = useState([]);\n\n  useEffect(() => {\n    fetch("/api/users")\n      .then(response => response.json())\n      .then(setUsers);\n  }, []);\n}',
              checks: [
                { type: "contains", value: "useEffect" },
                { type: "contains", value: "setUsers" },
              ],
            },
            {
              title: "Add Loading State",
              instructions:
                "Track whether an API request is loading.",
              starterCode:
                "const [loading, setLoading] = useState(true);\n\n// Update after request.",
              solution:
                "const [loading, setLoading] = useState(true);\n\nfetch('/api/users')\n  .then(response => response.json())\n  .then(data => {\n    setUsers(data);\n    setLoading(false);\n  });",
              checks: [
                { type: "contains", value: "setLoading" },
                { type: "contains", value: "loading" },
              ],
            },
            {
              title: "Handle API Errors",
              instructions:
                "Catch errors from an API request and store an error message.",
              starterCode:
                "const [error, setError] = useState(\"\");\n\n// Add error handling.",
              solution:
                'fetch("/api/users")\n  .then(response => {\n    if (!response.ok) throw new Error("Request failed");\n    return response.json();\n  })\n  .catch(error => setError(error.message));',
              checks: [
                { type: "contains", value: "response.ok" },
                { type: "contains", value: "setError" },
              ],
            },
            {
              title: "Render API Data",
              instructions:
                "Render user names received from an API.",
              starterCode:
                "function Users({ users }) {\n  // Render users.\n}",
              solution:
                'function Users({ users }) {\n  return (\n    <ul>\n      {users.map(user => <li key={user.id}>{user.name}</li>)}\n    </ul>\n  );\n}',
              checks: [
                { type: "contains", value: ".map" },
                { type: "contains", value: "user.name" },
              ],
            },
            {
              title: "Create API Service Function",
              instructions:
                "Create a reusable function that retrieves users.",
              starterCode:
                "// Create getUsers.",
              solution:
                'export async function getUsers() {\n  const response = await fetch("/api/users");\n\n  if (!response.ok) {\n    throw new Error("Failed to load users");\n  }\n\n  return response.json();\n}',
              checks: [
                { type: "contains", value: "getUsers" },
                { type: "contains", value: "response.ok" },
              ],
            },
            {
              title: "Build an API Loading Component",
              instructions:
                "Create loading, error, and data states for a user list.",
              starterCode:
                "function UserList() {\n  // Create states and loading logic.\n}",
              solution:
                'function UserList() {\n  const [users, setUsers] = useState([]);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState("");\n\n  useEffect(() => {\n    getUsers()\n      .then(setUsers)\n      .catch(error => setError(error.message))\n      .finally(() => setLoading(false));\n  }, []);\n\n  if (loading) return <p>Loading...</p>;\n  if (error) return <p>{error}</p>;\n  return <ul>{users.map(user => <li key={user.id}>{user.name}</li>)}</ul>;\n}',
              checks: [
                { type: "contains", value: "loading" },
                { type: "contains", value: "error" },
                { type: "contains", value: "finally" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "Where can an initial API request be triggered?",
              answer: "Commonly inside a useEffect when the component mounts.",
            },
            {
              question: "Why track loading?",
              answer: "To provide feedback while asynchronous data is being retrieved.",
            },
            {
              question: "Why track errors?",
              answer: "To show useful feedback when a request fails.",
            },
            {
              question: "Should HTTP failures be checked?",
              answer: "Yes, response status should be handled.",
            },
            {
              question: "Why create API service functions?",
              answer: "To separate network logic from UI components and improve reuse.",
            },
            {
              question: "What does finally help with?",
              answer: "Cleanup or final state updates after success or failure.",
            },
          ],
        }),

        makeTopic({
          id: "react-context-state-management",
          title: "React Context & State Management",
          description:
            "Share application state using Context and understand when larger state-management solutions are useful.",

          explanation:
            "React Context provides a way to share values across a component tree without passing props through every intermediate component.",

          why:
            "Some values such as authenticated users, themes, language, and application configuration are needed by many components.",

          how:
            "A context is created, a Provider supplies a value, and consuming components read that value with useContext.",

          syntax:
            'const ThemeContext = createContext("light");\n\nfunction App() {\n  return (\n    <ThemeContext.Provider value="dark">\n      <Dashboard />\n    </ThemeContext.Provider>\n  );\n}',

          syntaxExplanation:
            "createContext creates the context. The Provider supplies a value. useContext reads that value from a descendant component.",

          examples:
            'const theme = useContext(ThemeContext);',

          when:
            "Use Context for shared state that many components need and that does not require a more specialized state architecture.",

          mistakes:
            "Avoid putting every piece of state into Context. Excessive global state can make updates harder to reason about.",

          realWorld:
            "Authentication context, theme providers, language settings, feature flags, and application configuration commonly use Context.",

          practicals: [
            {
              title: "Create a Context",
              instructions:
                "Create a ThemeContext with a light default.",
              starterCode:
                "// Create context.",
              solution:
                'import { createContext } from "react";\n\nconst ThemeContext = createContext("light");',
              checks: [
                { type: "contains", value: "createContext" },
                { type: "contains", value: "ThemeContext" },
              ],
            },
            {
              title: "Provide Context",
              instructions:
                "Provide a dark theme value to child components.",
              starterCode:
                "const ThemeContext = createContext(\"light\");\n\n// Add provider.",
              solution:
                'const ThemeContext = createContext("light");\n\nfunction App() {\n  return (\n    <ThemeContext.Provider value="dark">\n      <Dashboard />\n    </ThemeContext.Provider>\n  );\n}',
              checks: [
                { type: "contains", value: "ThemeContext.Provider" },
                { type: "contains", value: 'value="dark"' },
              ],
            },
            {
              title: "Consume Context",
              instructions:
                "Read the theme using useContext.",
              starterCode:
                "function Dashboard() {\n  // Read theme.\n}",
              solution:
                'function Dashboard() {\n  const theme = useContext(ThemeContext);\n  return <p>{theme}</p>;\n}',
              checks: [
                { type: "contains", value: "useContext" },
                { type: "contains", value: "theme" },
              ],
            },
            {
              title: "Create Auth Context",
              instructions:
                "Create a context for the current user.",
              starterCode:
                "// Create authentication context.",
              solution:
                'const AuthContext = createContext({ user: null });',
              checks: [
                { type: "contains", value: "AuthContext" },
                { type: "contains", value: "createContext" },
              ],
            },
            {
              title: "Provide User Data",
              instructions:
                "Provide a user object through AuthContext.",
              starterCode:
                "const user = { name: \"Rahul\" };\n\n// Provide user.",
              solution:
                'const user = { name: "Rahul" };\n\n<AuthContext.Provider value={{ user }}>\n  <Dashboard />\n</AuthContext.Provider>',
              checks: [
                { type: "contains", value: "AuthContext.Provider" },
                { type: "contains", value: "user" },
              ],
            },
            {
              title: "Build a Theme Provider",
              instructions:
                "Create a reusable ThemeProvider component.",
              starterCode:
                "const ThemeContext = createContext(\"light\");\n\n// Build provider.",
              solution:
                'function ThemeProvider({ children }) {\n  const [theme, setTheme] = useState("light");\n\n  return (\n    <ThemeContext.Provider value={{ theme, setTheme }}>\n      {children}\n    </ThemeContext.Provider>\n  );\n}',
              checks: [
                { type: "contains", value: "ThemeProvider" },
                { type: "contains", value: "setTheme" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What problem does Context solve?",
              answer: "Sharing values across a component tree without prop drilling.",
            },
            {
              question: "What does Provider do?",
              answer: "Supplies a context value to descendant components.",
            },
            {
              question: "What does useContext do?",
              answer: "Reads a context value from a component.",
            },
            {
              question: "Should all state be global?",
              answer: "No, keep state local when possible.",
            },
            {
              question: "What can Context commonly store?",
              answer: "Theme, authentication state, language, and shared configuration.",
            },
            {
              question: "When might another state library help?",
              answer: "When application state becomes large, complex, or needs specialized workflows.",
            },
          ],
        }),

        makeTopic({
          id: "react-component-architecture",
          title: "React Component Architecture",
          description:
            "Design reusable, maintainable React components and organize application responsibilities.",

          explanation:
            "Component architecture determines how UI, state, data access, and reusable behavior are divided across a React application.",

          why:
            "Good architecture makes applications easier to extend, test, debug, and maintain as they grow.",

          how:
            "Components should have clear responsibilities, receive data through props when appropriate, and separate reusable logic from presentation when beneficial.",

          syntax:
            "function UserCard({ user }) {\n  return <article>{user.name}</article>;\n}",

          syntaxExplanation:
            "The component receives only the data it needs and focuses on rendering the user representation.",

          examples:
            "A dashboard might contain Dashboard, Sidebar, Header, UserCard, StatisticsCard, and ActivityList components rather than one enormous component.",

          when:
            "Use component decomposition when a component becomes difficult to understand, contains repeated UI, or mixes unrelated responsibilities.",

          mistakes:
            "Avoid creating both giant components and excessive one-line components with no meaningful reuse.",

          realWorld:
            "Production React projects organize pages, shared UI, features, forms, hooks, API services, and utilities into maintainable structures.",

          practicals: [
            {
              title: "Extract a Card Component",
              instructions:
                "Create a reusable card component from a title and description.",
              starterCode:
                "function Card({ title, description }) {\n  // Build component.\n}",
              solution:
                "function Card({ title, description }) {\n  return (\n    <article>\n      <h2>{title}</h2>\n      <p>{description}</p>\n    </article>\n  );\n}",
              checks: [
                { type: "contains", value: "{title}" },
                { type: "contains", value: "{description}" },
              ],
            },
            {
              title: "Create a User List",
              instructions:
                "Separate user list rendering into a reusable component.",
              starterCode:
                "function UserList({ users }) {\n  // Render users.\n}",
              solution:
                'function UserList({ users }) {\n  return (\n    <ul>\n      {users.map(user => (\n        <li key={user.id}>{user.name}</li>\n      ))}\n    </ul>\n  );\n}',
              checks: [
                { type: "contains", value: "users.map" },
                { type: "contains", value: "key={user.id}" },
              ],
            },
            {
              title: "Create a Button Component",
              instructions:
                "Create a reusable button receiving children and onClick.",
              starterCode:
                "function Button({ children, onClick }) {\n  // Build button.\n}",
              solution:
                "function Button({ children, onClick }) {\n  return <button onClick={onClick}>{children}</button>;\n}",
              checks: [
                { type: "contains", value: "{children}" },
                { type: "contains", value: "onClick" },
              ],
            },
            {
              title: "Separate API Logic",
              instructions:
                "Create a service function separate from the UI component.",
              starterCode:
                "// Create getProducts service.",
              solution:
                'export async function getProducts() {\n  const response = await fetch("/api/products");\n  if (!response.ok) throw new Error("Failed to load products");\n  return response.json();\n}',
              checks: [
                { type: "contains", value: "getProducts" },
                { type: "contains", value: "response.ok" },
              ],
            },
            {
              title: "Create a Feature Component",
              instructions:
                "Build a reusable product card that accepts product data.",
              starterCode:
                "function ProductCard({ product }) {\n  // Build card.\n}",
              solution:
                "function ProductCard({ product }) {\n  return (\n    <article>\n      <h2>{product.name}</h2>\n      <p>₹{product.price}</p>\n    </article>\n  );\n}",
              checks: [
                { type: "contains", value: "product.name" },
                { type: "contains", value: "product.price" },
              ],
            },
            {
              title: "Design a Dashboard",
              instructions:
                "Create a dashboard composed from reusable Header, Sidebar, and Content components.",
              starterCode:
                "function Dashboard() {\n  // Compose components.\n}",
              solution:
                "function Dashboard() {\n  return (\n    <div>\n      <Header />\n      <Sidebar />\n      <main>\n        <Content />\n      </main>\n    </div>\n  );\n}",
              checks: [
                { type: "contains", value: "<Header" },
                { type: "contains", value: "<Sidebar" },
                { type: "contains", value: "<Content" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is component architecture?",
              answer: "How an application divides UI and behavior into maintainable components.",
            },
            {
              question: "Why split components?",
              answer: "To improve reuse, readability, testing, and maintenance.",
            },
            {
              question: "What is prop drilling?",
              answer: "Passing props through components that do not otherwise need the data.",
            },
            {
              question: "Should every element be a component?",
              answer: "No, create components where they provide meaningful reuse or separation.",
            },
            {
              question: "Where should API logic live?",
              answer: "Often in reusable service functions or data-access layers.",
            },
            {
              question: "What makes a component reusable?",
              answer: "A clear responsibility and configurable inputs.",
            },
          ],
        }),

        makeTopic({
          id: "react-testing-performance",
          title: "React Testing & Performance",
          description:
            "Test React behavior and apply practical performance techniques.",

          explanation:
            "React testing verifies user-visible behavior and component logic. Performance work focuses on reducing unnecessary rendering and expensive calculations.",

          why:
            "Production applications need confidence that changes do not break important workflows and should remain responsive as they grow.",

          how:
            "Tests render components, simulate user behavior, and verify visible results. Performance techniques reduce unnecessary work when evidence shows it is needed.",

          syntax:
            'expect(screen.getByText("Dashboard")).toBeInTheDocument();',

          syntaxExplanation:
            "Testing libraries commonly provide queries and assertions around rendered UI. Performance APIs such as memoization can reduce repeated calculations or renders when appropriate.",

          examples:
            "A login component can be tested by rendering it, entering credentials, clicking submit, and checking that the expected UI state appears.",

          when:
            "Add tests around critical workflows and optimize components when profiling identifies unnecessary work.",

          mistakes:
            "Avoid testing implementation details instead of user behavior and avoid memoizing everything without evidence of a performance problem.",

          realWorld:
            "Professional React projects commonly use unit, component, integration, and end-to-end testing along with performance profiling.",

          practicals: [
            {
              title: "Test Visible Text",
              instructions:
                "Write a test assertion that Dashboard text is present.",
              starterCode:
                '// Add test assertion.',
              solution:
                'expect(screen.getByText("Dashboard")).toBeInTheDocument();',
              checks: [
                { type: "contains", value: "getByText" },
                { type: "contains", value: "toBeInTheDocument" },
              ],
            },
            {
              title: "Test a Button",
              instructions:
                "Find a Save button and assert that it exists.",
              starterCode:
                "// Find and test Save button.",
              solution:
                'const button = screen.getByRole("button", { name: "Save" });\nexpect(button).toBeInTheDocument();',
              checks: [
                { type: "contains", value: "getByRole" },
                { type: "contains", value: "Save" },
              ],
            },
            {
              title: "Test User Interaction",
              instructions:
                "Click a button and verify that a message appears.",
              starterCode:
                "// Add interaction test.",
              solution:
                'await user.click(screen.getByRole("button", { name: "Save" }));\nexpect(screen.getByText("Saved")).toBeInTheDocument();',
              checks: [
                { type: "contains", value: "user.click" },
                { type: "contains", value: "Saved" },
              ],
            },
            {
              title: "Memoize Expensive Data",
              instructions:
                "Use useMemo to avoid recalculating a filtered list unnecessarily.",
              starterCode:
                "function Products({ products, search }) {\n  // Memoize filtering.\n}",
              solution:
                'const filtered = useMemo(() => {\n  return products.filter(product => product.name.includes(search));\n}, [products, search]);',
              checks: [
                { type: "contains", value: "useMemo" },
                { type: "contains", value: "[products, search]" },
              ],
            },
            {
              title: "Memoize a Component",
              instructions:
                "Wrap a pure presentational component with React.memo.",
              starterCode:
                "function UserCard({ name }) {\n  return <p>{name}</p>;\n}\n\n// Optimize component.",
              solution:
                'const UserCard = React.memo(function UserCard({ name }) {\n  return <p>{name}</p>;\n});',
              checks: [
                { type: "contains", value: "React.memo" },
                { type: "contains", value: "UserCard" },
              ],
            },
            {
              title: "Test Form Validation",
              instructions:
                "Assert that a required email message appears after submission.",
              starterCode:
                "// Add validation test.",
              solution:
                'await user.click(screen.getByRole("button", { name: "Submit" }));\nexpect(screen.getByText("Email is required")).toBeInTheDocument();',
              checks: [
                { type: "contains", value: "Submit" },
                { type: "contains", value: "Email is required" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What should UI tests focus on?",
              answer: "User-visible behavior and meaningful application outcomes.",
            },
            {
              question: "What is React.memo?",
              answer: "A mechanism that can skip rendering when props are unchanged.",
            },
            {
              question: "What does useMemo cache?",
              answer: "The result of a calculation between renders.",
            },
            {
              question: "Should everything be memoized?",
              answer: "No, use memoization when it provides meaningful benefit.",
            },
            {
              question: "Why test forms?",
              answer: "Forms often contain critical validation and submission workflows.",
            },
            {
              question: "How should performance problems be found?",
              answer: "Use profiling and measurement rather than guessing.",
            },
          ],
        }),

        makeTopic({
          id: "production-react-application",
          title: "Build & Deploy a Production React Application",
          description:
            "Combine React skills into a production-style application with routing, API integration, testing, and deployment.",

          explanation:
            "A production React application combines components, state, routing, forms, API communication, validation, error handling, testing, environment configuration, and deployment practices.",

          why:
            "Learning isolated concepts is not enough for real development. A production-style project demonstrates how the pieces work together.",

          how:
            "A production application is planned around features, divided into components, connected to backend services, tested, built, configured, and deployed.",

          syntax:
            "npm run build",

          syntaxExplanation:
            "A production build bundles and optimizes the application for deployment. Environment configuration should provide appropriate API endpoints and other non-secret configuration values.",

          examples:
            "A full-stack dashboard might include authentication, protected routes, profile management, API-backed data, forms, loading states, error handling, and responsive UI.",

          when:
            "Use these practices whenever preparing a React project for a real user, internship demonstration, portfolio, college launch, or production deployment.",

          mistakes:
            "Avoid hardcoding secrets, ignoring API errors, deploying untested code, using development configuration in production, and keeping unnecessary debugging logs.",

          realWorld:
            "Production React applications are deployed through platforms such as Vercel, Netlify, cloud infrastructure, containers, or custom hosting environments.",

          practicals: [
            {
              title: "Create Production Environment Config",
              instructions:
                "Create a frontend environment variable for an API base URL.",
              starterCode:
                "// Define an environment variable.",
              solution:
                'const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;\nconsole.log(API_BASE_URL);',
              checks: [
                { type: "contains", value: "import.meta.env" },
                { type: "contains", value: "VITE_API_BASE_URL" },
              ],
            },
            {
              title: "Create API Client",
              instructions:
                "Create a reusable API client using the configured base URL.",
              starterCode:
                "const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;\n\n// Create client function.",
              solution:
                'const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;\n\nexport async function apiGet(path) {\n  const response = await fetch(`${API_BASE_URL}${path}`);\n\n  if (!response.ok) {\n    throw new Error("API request failed");\n  }\n\n  return response.json();\n}',
              checks: [
                { type: "contains", value: "API_BASE_URL" },
                { type: "contains", value: "response.ok" },
              ],
            },
            {
              title: "Create Protected Route Logic",
              instructions:
                "Render a dashboard only when an authenticated user exists.",
              starterCode:
                "function DashboardRoute({ user }) {\n  // Protect dashboard.\n}",
              solution:
                'function DashboardRoute({ user }) {\n  if (!user) {\n    return <Navigate to="/login" replace />;\n  }\n\n  return <Dashboard />;\n}',
              checks: [
                { type: "contains", value: "Navigate" },
                { type: "contains", value: "/login" },
              ],
            },
            {
              title: "Add Error Boundary Concept",
              instructions:
                "Create a basic error boundary class for production error handling.",
              starterCode:
                "class ErrorBoundary extends React.Component {\n  // Implement boundary.\n}",
              solution:
                'class ErrorBoundary extends React.Component {\n  constructor(props) {\n    super(props);\n    this.state = { hasError: false };\n  }\n\n  static getDerivedStateFromError() {\n    return { hasError: true };\n  }\n\n  render() {\n    if (this.state.hasError) {\n      return <p>Something went wrong.</p>;\n    }\n\n    return this.props.children;\n  }\n}',
              checks: [
                { type: "contains", value: "getDerivedStateFromError" },
                { type: "contains", value: "hasError" },
              ],
            },
            {
              title: "Create a Production Checklist",
              instructions:
                "Create an array representing important deployment checks.",
              starterCode:
                "// Create checklist.",
              solution:
                'const checklist = [\n  "Environment variables configured",\n  "API endpoints verified",\n  "Tests passing",\n  "Production build successful",\n  "Secrets excluded from source control"\n];\n\nconsole.log(checklist);',
              checks: [
                { type: "contains", value: "Environment variables configured" },
                { type: "contains", value: "Tests passing" },
              ],
            },
            {
              title: "Build a Production App Structure",
              instructions:
                "Create a high-level React application structure using reusable pages and components.",
              starterCode:
                "// Define application components.",
              solution:
                "function App() {\n  return (\n    <Routes>\n      <Route path=\"/\" element={<Home />} />\n      <Route path=\"/login\" element={<Login />} />\n      <Route path=\"/dashboard\" element={<Dashboard />} />\n      <Route path=\"/profile\" element={<Profile />} />\n    </Routes>\n  );\n}",
              checks: [
                { type: "contains", value: "<Home" },
                { type: "contains", value: "<Login" },
                { type: "contains", value: "<Dashboard" },
                { type: "contains", value: "<Profile" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What makes a React project production-ready?",
              answer: "Reliable architecture, validation, error handling, testing, configuration, security, and deployment practices.",
            },
            {
              question: "Should secrets be stored in frontend code?",
              answer: "No. Frontend code is delivered to users and cannot safely hide secrets.",
            },
            {
              question: "Why use environment variables?",
              answer: "To configure environment-specific non-secret values such as API URLs.",
            },
            {
              question: "Why run a production build?",
              answer: "To create optimized deployable application assets.",
            },
            {
              question: "Why test before deployment?",
              answer: "To catch regressions before users encounter them.",
            },
            {
              question: "What should a deployment checklist contain?",
              answer: "Configuration, tests, build validation, API checks, security, and monitoring considerations.",
            },
          ],
        }),
      ],
    },
  ],
};

export default javascriptReact;