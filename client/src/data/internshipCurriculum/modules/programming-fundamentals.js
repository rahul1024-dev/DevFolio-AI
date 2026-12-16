const lessonSections = (
  explanation,
  why,
  how,
  syntax,
  syntaxExplanation,
  examples,
  when,
  mistakes,
  realWorld
) => [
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
    title: "Syntax / structure",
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

const createQuickChecks = (topic) => [
  {
    question: `What is the main purpose of ${topic}?`,
    answer:
      "It helps developers build correct, readable, maintainable, and reliable software.",
  },
  {
    question: "What should you identify before writing code?",
    answer:
      "Identify the inputs, required processing, expected outputs, constraints, and edge cases.",
  },
  {
    question: "Why should a problem be broken into smaller parts?",
    answer:
      "Smaller parts are easier to understand, implement, test, debug, and maintain.",
  },
  {
    question: "Why are edge cases important?",
    answer:
      "They reveal failures that may not appear when testing only normal input.",
  },
  {
    question: "How can you check whether your solution works?",
    answer:
      "Test normal cases, boundary cases, invalid input, and compare actual results with expected results.",
  },
  {
    question: "Why is this skill important for Software Developers?",
    answer:
      "It supports feature development, debugging, testing, teamwork, and long-term maintenance.",
  },
];

const programmingConceptsProblemSolving = {
  id: "programming-concepts-problem-solving",
  title: "Programming Concepts & Problem Solving",
  description:
    "Understand programs, algorithms, input-process-output, pseudocode, flowcharts, and structured problem solving.",

  lesson: {
    sections: lessonSections(
      "Programming is the process of expressing a solution to a problem in a form a computer can execute. Developers first understand the requirement, identify inputs and outputs, break the problem into steps, and then implement those steps in a programming language.",
      "Problem-solving skills are more important than memorizing syntax. A developer who can clearly analyze a requirement can learn different programming languages and frameworks more effectively.",
      "A problem is normally divided into input, processing, and output. The developer identifies smaller tasks, decides their order, writes an algorithm or pseudocode, implements it, and tests the result.",
      "A simple structure is: receive input, validate input, process the data, and return or display the result. Pseudocode can be used before actual programming syntax.",
      "Pseudocode describes program logic using simple language. Flowcharts represent decisions and processes visually. Both help developers verify logic before implementation.",
      "Examples include calculating a bill, finding the largest number, calculating student grades, checking eligibility, and processing a simple menu.",
      "Use structured problem solving whenever a requirement is unclear or contains multiple steps. It is especially useful before implementing larger features.",
      "Common mistakes include starting to code without understanding the requirement, ignoring edge cases, mixing multiple responsibilities, and creating unnecessarily complicated solutions.",
      "Professional developers use requirements analysis, pseudocode, diagrams, tickets, acceptance criteria, and test cases to plan software before and during implementation."
    ),
  },

  practicals: createPracticals("programming-concepts-problem-solving", [
    {
      title: "Build an Input-Process-Output Calculator",
      instructions:
        "Create a calculator that accepts two numbers and an operation. Separate input, processing, and output clearly.",
      starterCode:
`function solve(a, b, operation) {
  // Add your solution here.
}`,
      solution:
`function solve(a, b, operation) {
  if (operation === "add") return a + b;
  if (operation === "subtract") return a - b;
  if (operation === "multiply") return a * b;
  if (operation === "divide") {
    if (b === 0) return null;
    return a / b;
  }
  return null;
}`,
      checks: [
        { type: "contains", value: "function" },
        { type: "contains", value: "return" },
        { type: "manual", value: "Handles the requested operation." },
        { type: "manual", value: "Handles division by zero." },
        { type: "manual", value: "Uses clear logic." },
        { type: "manual", value: "Produces correct results." },
      ],
    },
    {
      title: "Write Pseudocode for a Student Grade Calculator",
      instructions:
        "Design logic that accepts a mark from 0 to 100 and returns an appropriate grade.",
      starterCode:
`function solve(mark) {
  // Design the grade logic.
}`,
      solution:
`function solve(mark) {
  if (mark < 0 || mark > 100) return "Invalid";
  if (mark >= 90) return "A";
  if (mark >= 80) return "B";
  if (mark >= 70) return "C";
  if (mark >= 60) return "D";
  return "F";
}`,
      checks: [
        { type: "contains", value: "if" },
        { type: "contains", value: "return" },
        { type: "manual", value: "Rejects invalid marks." },
        { type: "manual", value: "Handles grade boundaries." },
        { type: "manual", value: "Uses readable conditions." },
        { type: "manual", value: "Returns the expected grade." },
      ],
    },
    {
      title: "Create a Number Classification Flow",
      instructions:
        "Classify a number as positive, negative, or zero and identify whether it is even or odd when applicable.",
      starterCode:
`function solve(number) {
  // Implement the classification.
}`,
      solution:
`function solve(number) {
  if (number === 0) return "zero";

  if (number > 0) {
    return number % 2 === 0
      ? "positive even"
      : "positive odd";
  }

  return number % 2 === 0
    ? "negative even"
    : "negative odd";
}`,
      checks: [
        { type: "contains", value: "%" },
        { type: "contains", value: "return" },
        { type: "manual", value: "Handles zero." },
        { type: "manual", value: "Handles positive numbers." },
        { type: "manual", value: "Handles negative numbers." },
        { type: "manual", value: "Correctly identifies parity." },
      ],
    },
    {
      title: "Decompose a Simple Billing Problem",
      instructions:
        "Calculate subtotal, tax, and final total from a collection of products.",
      starterCode:
`function solve(items) {
  // Calculate the bill.
}`,
      solution:
`function solve(items) {
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.18;

  return {
    subtotal,
    tax,
    total: subtotal + tax,
  };
}`,
      checks: [
        { type: "contains", value: "reduce" },
        { type: "contains", value: "subtotal" },
        { type: "manual", value: "Calculates item totals." },
        { type: "manual", value: "Calculates tax." },
        { type: "manual", value: "Returns final total." },
        { type: "manual", value: "Handles multiple products." },
      ],
    },
    {
      title: "Design a Menu-Driven Program",
      instructions:
        "Create a small menu utility that performs different operations based on the selected option.",
      starterCode:
`function solve(choice, value) {
  // Implement menu operations.
}`,
      solution:
`function solve(choice, value) {
  switch (choice) {
    case "double":
      return value * 2;
    case "square":
      return value * value;
    case "cube":
      return value * value * value;
    default:
      return null;
  }
}`,
      checks: [
        { type: "contains", value: "switch" },
        { type: "contains", value: "default" },
        { type: "manual", value: "Supports multiple menu options." },
        { type: "manual", value: "Handles invalid choices." },
        { type: "manual", value: "Returns correct results." },
        { type: "manual", value: "Uses readable control flow." },
      ],
    },
    {
      title: "Build a Mini Problem-Solving Challenge",
      instructions:
        "Accept a number collection and calculate its minimum, maximum, and average.",
      starterCode:
`function solve(numbers) {
  // Analyze the collection.
}`,
      solution:
`function solve(numbers) {
  if (numbers.length === 0) return null;

  const sum = numbers.reduce(
    (total, number) => total + number,
    0
  );

  return {
    minimum: Math.min(...numbers),
    maximum: Math.max(...numbers),
    average: sum / numbers.length,
  };
}`,
      checks: [
        { type: "contains", value: "reduce" },
        { type: "contains", value: "Math.min" },
        { type: "manual", value: "Handles an empty collection." },
        { type: "manual", value: "Calculates minimum." },
        { type: "manual", value: "Calculates maximum." },
        { type: "manual", value: "Calculates average." },
      ],
    },
  ]),

  quickChecks: createQuickChecks(
    "Programming Concepts & Problem Solving"
  ),
};

const variablesDataTypesOperators = {
  id: "variables-data-types-operators",
  title: "Variables, Data Types & Operators",
  description:
    "Learn how programs store information and perform calculations using variables, data types, expressions, and operators.",

  lesson: {
    sections: lessonSections(
      "Variables allow programs to store values that can be used and changed during execution. Data types describe what kind of value is stored, while operators allow developers to perform calculations and comparisons.",
      "Almost every program needs to store information such as names, numbers, prices, statuses, and collections. Choosing appropriate data types makes code predictable and easier to maintain.",
      "A variable is assigned a value and can later be read or updated. Expressions combine values and operators to produce a result. Boolean expressions are commonly used for decisions.",
      "Common JavaScript forms include const name = value and let count = value. Operators include +, -, *, /, %, ===, !==, >, <, &&, ||, and !.",
      "Use const when a binding does not need reassignment and let when reassignment is required. Use strict comparisons such as === where appropriate and be aware of type conversion.",
      "Examples include prices, quantities, temperatures, scores, boolean flags, and unit conversions.",
      "Use variables and operators whenever a program needs to store, calculate, compare, or transform information.",
      "Common mistakes include confusing assignment with comparison, relying on unexpected type coercion, using unclear variable names, and performing calculations without validating input.",
      "Production applications use variables and operators throughout APIs, business logic, databases, user interfaces, calculations, and validation."
    ),
  },

  practicals: createPracticals("variables-data-types-operators", [
    {
      title: "Create a Temperature Converter",
      instructions:
        "Convert Celsius to Fahrenheit and return the converted temperature.",
      starterCode:
`function solve(celsius) {
  // Convert Celsius to Fahrenheit.
}`,
      solution:
`function solve(celsius) {
  return (celsius * 9) / 5 + 32;
}`,
      checks: [
        { type: "contains", value: "return" },
        { type: "contains", value: "9" },
        { type: "manual", value: "Uses the correct conversion formula." },
        { type: "manual", value: "Accepts numeric input." },
        { type: "manual", value: "Returns a number." },
        { type: "manual", value: "Works with negative temperatures." },
      ],
    },
    {
      title: "Build a Shopping Bill Calculator",
      instructions:
        "Calculate the total cost of multiple products using price and quantity.",
      starterCode:
`function solve(items) {
  // Calculate total.
}`,
      solution:
`function solve(items) {
  return items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}`,
      checks: [
        { type: "contains", value: "reduce" },
        { type: "contains", value: "quantity" },
        { type: "manual", value: "Uses price and quantity." },
        { type: "manual", value: "Supports multiple items." },
        { type: "manual", value: "Returns the correct total." },
        { type: "manual", value: "Handles an empty list." },
      ],
    },
    {
      title: "Calculate Age from Birth Year",
      instructions:
        "Calculate a person's age from their birth year and current year.",
      starterCode:
`function solve(birthYear, currentYear) {
  // Calculate age.
}`,
      solution:
`function solve(birthYear, currentYear) {
  if (birthYear > currentYear) return null;
  return currentYear - birthYear;
}`,
      checks: [
        { type: "contains", value: "return" },
        { type: "contains", value: "-" },
        { type: "manual", value: "Calculates the age correctly." },
        { type: "manual", value: "Rejects a future birth year." },
        { type: "manual", value: "Uses meaningful parameters." },
        { type: "manual", value: "Returns null for invalid input." },
      ],
    },
    {
      title: "Compare Two Numbers",
      instructions:
        "Compare two numbers and return whether the first is greater, smaller, or equal.",
      starterCode:
`function solve(a, b) {
  // Compare a and b.
}`,
      solution:
`function solve(a, b) {
  if (a === b) return "equal";
  if (a > b) return "greater";
  return "smaller";
}`,
      checks: [
        { type: "contains", value: "===" },
        { type: "contains", value: ">" },
        { type: "manual", value: "Handles equality." },
        { type: "manual", value: "Handles greater values." },
        { type: "manual", value: "Handles smaller values." },
        { type: "manual", value: "Returns clear results." },
      ],
    },
    {
      title: "Build an Eligibility Checker",
      instructions:
        "Check whether a person is eligible based on age and identity verification.",
      starterCode:
`function solve(age, hasId) {
  // Implement eligibility logic.
}`,
      solution:
`function solve(age, hasId) {
  return age >= 18 && hasId
    ? "Eligible"
    : "Not eligible";
}`,
      checks: [
        { type: "contains", value: "&&" },
        { type: "contains", value: "18" },
        { type: "manual", value: "Checks age." },
        { type: "manual", value: "Checks verification." },
        { type: "manual", value: "Uses boolean logic." },
        { type: "manual", value: "Returns the correct result." },
      ],
    },
    {
      title: "Create a Unit Conversion Utility",
      instructions:
        "Create a utility that supports several common unit conversions.",
      starterCode:
`function solve(value, unit) {
  // Implement conversions.
}`,
      solution:
`function solve(value, unit) {
  if (unit === "km-to-miles") return value * 0.621371;
  if (unit === "miles-to-km") return value * 1.60934;
  if (unit === "kg-to-lb") return value * 2.20462;
  if (unit === "lb-to-kg") return value * 0.453592;

  return null;
}`,
      checks: [
        { type: "contains", value: "km-to-miles" },
        { type: "contains", value: "return" },
        { type: "manual", value: "Supports multiple conversions." },
        { type: "manual", value: "Uses appropriate formulas." },
        { type: "manual", value: "Handles unknown units." },
        { type: "manual", value: "Returns numeric results." },
      ],
    },
  ]),

  quickChecks: createQuickChecks(
    "Variables, Data Types & Operators"
  ),
};

const conditionalStatementsControlFlow = {
  id: "conditional-statements-control-flow",
  title: "Conditional Statements & Control Flow",
  description:
    "Control program execution using conditions, branching, boolean logic, and decision-making structures.",

  lesson: {
    sections: lessonSections(
      "Conditional statements allow a program to choose different actions based on data. Control flow determines which statements execute and in what order.",
      "Applications constantly make decisions such as whether a user is authenticated, whether an order qualifies for a discount, or whether input is valid.",
      "A condition evaluates to true or false. The program then executes the matching branch. Multiple conditions can be combined using logical operators.",
      "Common structures include if, else if, else, switch, ternary expressions, and boolean operators such as &&, ||, and !.",
      "Conditions should be ordered from specific or important cases to general cases. Guard conditions can reject invalid input early.",
      "Examples include grade classification, login validation, discounts, eligibility checks, and menu selection.",
      "Use conditional logic whenever software behavior depends on input, application state, permissions, or business rules.",
      "Common mistakes include overlapping conditions, unreachable branches, missing default handling, and overly complicated nested conditions.",
      "Production applications use conditional logic in authentication, authorization, validation, pricing, workflows, API responses, and user-interface behavior."
    ),
  },

  practicals: createPracticals("conditional-statements-control-flow", [
    {
      title: "Build a Grade Classifier",
      instructions:
        "Return a grade based on a mark between 0 and 100.",
      starterCode:
`function solve(mark) {
  // Implement grading logic.
}`,
      solution:
`function solve(mark) {
  if (mark < 0 || mark > 100) return "Invalid";
  if (mark >= 90) return "A";
  if (mark >= 75) return "B";
  if (mark >= 60) return "C";
  if (mark >= 50) return "D";
  return "F";
}`,
      checks: [
        { type: "contains", value: "if" },
        { type: "contains", value: "Invalid" },
        { type: "manual", value: "Handles boundaries correctly." },
        { type: "manual", value: "Rejects invalid marks." },
        { type: "manual", value: "Returns the correct grade." },
        { type: "manual", value: "Uses readable conditions." },
      ],
    },
    {
      title: "Create a Discount Calculator",
      instructions:
        "Apply a discount based on the purchase amount.",
      starterCode:
`function solve(amount) {
  // Calculate discounted price.
}`,
      solution:
`function solve(amount) {
  const rate =
    amount >= 5000 ? 0.20 :
    amount >= 2000 ? 0.10 :
    0;

  return amount - amount * rate;
}`,
      checks: [
        { type: "contains", value: "5000" },
        { type: "contains", value: "0.20" },
        { type: "manual", value: "Applies the correct discount tier." },
        { type: "manual", value: "Handles smaller purchases." },
        { type: "manual", value: "Returns final price." },
        { type: "manual", value: "Uses readable logic." },
      ],
    },
    {
      title: "Build a Login Decision Flow",
      instructions:
        "Validate username and password and return an appropriate login result.",
      starterCode:
`function solve(username, password) {
  // Implement login validation.
}`,
      solution:
`function solve(username, password, expectedUsername, expectedPassword) {
  if (!username || !password) {
    return "Missing credentials";
  }

  return username === expectedUsername &&
    password === expectedPassword
    ? "Login successful"
    : "Invalid credentials";
}`,
      checks: [
        { type: "contains", value: "expectedUsername" },
        { type: "contains", value: "Invalid credentials" },
        { type: "manual", value: "Checks missing credentials." },
        { type: "manual", value: "Compares credentials." },
        { type: "manual", value: "Returns appropriate result." },
        { type: "manual", value: "Does not expose sensitive data." },
      ],
    },
    {
      title: "Create a Menu-Based Converter",
      instructions:
        "Create a converter that chooses its conversion based on a menu option.",
      starterCode:
`function solve(value, choice) {
  // Implement conversion choices.
}`,
      solution:
`function solve(value, choice) {
  if (choice === "cm-to-m") return value / 100;
  if (choice === "m-to-cm") return value * 100;
  if (choice === "c-to-f") return value * 9 / 5 + 32;
  if (choice === "f-to-c") return (value - 32) * 5 / 9;

  return null;
}`,
      checks: [
        { type: "contains", value: "cm-to-m" },
        { type: "contains", value: "return null" },
        { type: "manual", value: "Supports multiple choices." },
        { type: "manual", value: "Uses correct formulas." },
        { type: "manual", value: "Handles invalid choice." },
        { type: "manual", value: "Returns correct conversion." },
      ],
    },
    {
      title: "Implement an Eligibility Checker",
      instructions:
        "Determine eligibility using age, education, and experience requirements.",
      starterCode:
`function solve(age, education, experience) {
  // Implement eligibility rules.
}`,
      solution:
`function solve(age, education, experience) {
  return age >= 18 &&
    education === "graduate" &&
    experience >= 0
    ? "Eligible"
    : "Not eligible";
}`,
      checks: [
        { type: "contains", value: "&&" },
        { type: "contains", value: "graduate" },
        { type: "manual", value: "Checks all requirements." },
        { type: "manual", value: "Uses boolean logic." },
        { type: "manual", value: "Returns the correct decision." },
        { type: "manual", value: "Handles invalid requirements." },
      ],
    },
    {
      title: "Build a Multi-Rule Result Evaluator",
      instructions:
        "Calculate an average, determine whether all scores pass, and assign a result.",
      starterCode:
`function solve(scores) {
  // Evaluate scores.
}`,
      solution:
`function solve(scores) {
  const average =
    scores.reduce((a, b) => a + b, 0) / scores.length;

  const passed = scores.every(
    (score) => score >= 40
  );

  return {
    average,
    passed,
    grade:
      average >= 75 && passed
        ? "A"
        : passed
        ? "Pass"
        : "Fail",
  };
}`,
      checks: [
        { type: "contains", value: "every" },
        { type: "contains", value: "average" },
        { type: "manual", value: "Calculates average." },
        { type: "manual", value: "Checks every score." },
        { type: "manual", value: "Assigns a result." },
        { type: "manual", value: "Uses clear control flow." },
      ],
    },
  ]),

  quickChecks: createQuickChecks(
    "Conditional Statements & Control Flow"
  ),
};

const loopsFunctionsModularProgramming = {
  id: "loops-functions-modular-programming",
  title: "Loops, Functions & Modular Programming",
  description:
    "Use repetition, reusable functions, parameters, return values, scope, and modular design.",

  lesson: {
    sections: lessonSections(
      "Loops repeat a block of code while functions package reusable behavior. Modular programming separates responsibilities into smaller units that can be developed and tested independently.",
      "These concepts reduce duplication and make programs easier to extend. Instead of writing the same logic repeatedly, developers can create reusable functions and controlled loops.",
      "A loop repeatedly executes a block until its condition changes or the collection is exhausted. A function accepts inputs, performs a focused operation, and may return a result.",
      "Common structures include for, while, for...of, function declarations, arrow functions, parameters, return statements, and modules.",
      "A good function should have a clear responsibility. Parameters represent required inputs and return values provide results to the caller. Loops need clear termination conditions.",
      "Examples include calculating sums, searching collections, validating repeated input, processing records, and creating reusable calculators.",
      "Use functions whenever behavior is reused or can be isolated into a meaningful responsibility. Use loops when a task must be repeated.",
      "Common mistakes include infinite loops, functions that do too many things, excessive global state, missing return values, and unclear parameters.",
      "Professional applications are built from many functions and modules. APIs, services, utilities, components, and business logic all rely on modular design."
    ),
  },

  practicals: createPracticals("loops-functions-modular-programming", [
    {
      title: "Calculate a Range Sum",
      instructions:
        "Calculate the sum of all integers between two inclusive boundaries.",
      starterCode:
`function solve(start, end) {
  // Calculate the sum.
}`,
      solution:
`function solve(start, end) {
  let total = 0;

  for (let number = start; number <= end; number += 1) {
    total += number;
  }

  return total;
}`,
      checks: [
        { type: "contains", value: "for" },
        { type: "contains", value: "total" },
        { type: "manual", value: "Includes both boundaries." },
        { type: "manual", value: "Uses a terminating loop." },
        { type: "manual", value: "Returns the correct sum." },
        { type: "manual", value: "Uses readable variables." },
      ],
    },
    {
      title: "Build a Repeating Input Validator",
      instructions:
        "Process a collection of values and keep only valid non-negative numbers.",
      starterCode:
`function solve(values) {
  // Validate values.
}`,
      solution:
`function solve(values) {
  const valid = [];

  for (const value of values) {
    if (Number.isFinite(value) && value >= 0) {
      valid.push(value);
    }
  }

  return valid;
}`,
      checks: [
        { type: "contains", value: "for" },
        { type: "contains", value: "Number.isFinite" },
        { type: "manual", value: "Rejects invalid values." },
        { type: "manual", value: "Accepts zero." },
        { type: "manual", value: "Returns valid values." },
        { type: "manual", value: "Uses clear validation." },
      ],
    },
    {
      title: "Create Reusable Math Functions",
      instructions:
        "Create separate functions for addition, multiplication, and averaging.",
      starterCode:
`function add(a, b) {
  // Implement addition.
}

function multiply(a, b) {
  // Implement multiplication.
}

function average(values) {
  // Implement average.
}`,
      solution:
`function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

function average(values) {
  if (!values.length) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function solve(a, b, values) {
  return {
    sum: add(a, b),
    product: multiply(a, b),
    average: average(values),
  };
}`,
      checks: [
        { type: "contains", value: "function add" },
        { type: "contains", value: "function average" },
        { type: "manual", value: "Each function has one responsibility." },
        { type: "manual", value: "Functions return results." },
        { type: "manual", value: "Handles an empty collection." },
        { type: "manual", value: "Reuses functions from solve." },
      ],
    },
    {
      title: "Build a Number Search Utility",
      instructions:
        "Search a collection and return the index of a target value.",
      starterCode:
`function solve(numbers, target) {
  // Search the collection.
}`,
      solution:
`function solve(numbers, target) {
  for (let index = 0; index < numbers.length; index += 1) {
    if (numbers[index] === target) {
      return index;
    }
  }

  return -1;
}`,
      checks: [
        { type: "contains", value: "for" },
        { type: "contains", value: "-1" },
        { type: "manual", value: "Returns matching index." },
        { type: "manual", value: "Handles missing values." },
        { type: "manual", value: "Stops when target is found." },
        { type: "manual", value: "Uses correct indexing." },
      ],
    },
    {
      title: "Create a Menu-Driven Utility",
      instructions:
        "Create a utility that performs different operations based on a menu selection.",
      starterCode:
`function solve(choice, value) {
  // Implement the utility.
}`,
      solution:
`function solve(choice, value) {
  switch (choice) {
    case "double":
      return value * 2;
    case "square":
      return value ** 2;
    case "half":
      return value / 2;
    default:
      return null;
  }
}`,
      checks: [
        { type: "contains", value: "switch" },
        { type: "contains", value: "default" },
        { type: "manual", value: "Supports multiple operations." },
        { type: "manual", value: "Handles invalid choices." },
        { type: "manual", value: "Returns correct results." },
        { type: "manual", value: "Uses readable structure." },
      ],
    },
    {
      title: "Split a Program into Modules",
      instructions:
        "Separate calculation responsibilities into small reusable functions.",
      starterCode:
`function calculateTotal(items) {
  // Calculate subtotal.
}

function applyTax(amount, rate) {
  // Apply tax.
}

function solve(items) {
  // Combine the functions.
}`,
      solution:
`function calculateTotal(items) {
  return items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
}

function applyTax(amount, rate = 0.18) {
  return amount + amount * rate;
}

function solve(items, taxRate) {
  const subtotal = calculateTotal(items);
  return applyTax(subtotal, taxRate);
}`,
      checks: [
        { type: "contains", value: "calculateTotal" },
        { type: "contains", value: "applyTax" },
        { type: "manual", value: "Separates responsibilities." },
        { type: "manual", value: "Reuses functions." },
        { type: "manual", value: "Calculates the correct total." },
        { type: "manual", value: "Uses a default tax rate." },
      ],
    },
  ]),

  quickChecks: createQuickChecks(
    "Loops, Functions & Modular Programming"
  ),
};

const arraysObjectsCollections = {
  id: "arrays-objects-collections",
  title: "Arrays, Objects & Collections",
  description:
    "Store, search, filter, transform, and organize structured data using arrays, objects, maps, and sets.",

  lesson: {
    sections: lessonSections(
      "Collections allow programs to work with multiple related values. Arrays represent ordered data, objects represent structured records, and sets or maps provide specialized ways to organize information.",
      "Real applications rarely process only one value. Developers work with users, products, orders, messages, transactions, and other collections of records.",
      "Arrays can be iterated, filtered, mapped, reduced, and sorted. Objects group related properties. Sets remove duplicates, while maps associate keys with values.",
      "Common JavaScript structures include arrays, object literals, Set, Map, and methods such as map, filter, find, some, every, and reduce.",
      "Choose a collection based on the data relationship. Use arrays for ordered lists, objects for records, sets for uniqueness, and maps for key-based lookup.",
      "Examples include student records, product catalogs, inventories, employee data, and duplicate detection.",
      "Use collections whenever an application handles multiple related records or values.",
      "Common mistakes include mutating data unexpectedly, using the wrong collection type, ignoring missing properties, and assuming every record has identical data.",
      "Production applications use collections in API responses, database results, state management, data processing, and business logic."
    ),
  },

  practicals: createPracticals("arrays-objects-collections", [
    {
      title: "Build a Student Record Collection",
      instructions:
        "Accept student records and calculate the average mark for each student.",
      starterCode:
`function solve(students) {
  // Process student records.
}`,
      solution:
`function solve(students) {
  return students.map((student) => ({
    name: student.name,
    average:
      student.marks.reduce((a, b) => a + b, 0) /
      student.marks.length,
  }));
}`,
      checks: [
        { type: "contains", value: "map" },
        { type: "contains", value: "average" },
        { type: "manual", value: "Processes every student." },
        { type: "manual", value: "Calculates averages." },
        { type: "manual", value: "Returns structured records." },
        { type: "manual", value: "Uses readable properties." },
      ],
    },
    {
      title: "Create a Product Search Utility",
      instructions:
        "Search products by a case-insensitive name query.",
      starterCode:
`function solve(products, query) {
  // Search products.
}`,
      solution:
`function solve(products, query) {
  const search = query.toLowerCase();

  return products.filter((product) =>
    product.name.toLowerCase().includes(search)
  );
}`,
      checks: [
        { type: "contains", value: "filter" },
        { type: "contains", value: "includes" },
        { type: "manual", value: "Search is case-insensitive." },
        { type: "manual", value: "Returns matching products." },
        { type: "manual", value: "Handles no matches." },
        { type: "manual", value: "Uses readable logic." },
      ],
    },
    {
      title: "Remove Duplicate Values",
      instructions:
        "Remove duplicate values from an array while preserving unique values.",
      starterCode:
`function solve(values) {
  // Remove duplicates.
}`,
      solution:
`function solve(values) {
  return [...new Set(values)];
}`,
      checks: [
        { type: "contains", value: "Set" },
        { type: "contains", value: "..." },
        { type: "manual", value: "Removes duplicate values." },
        { type: "manual", value: "Preserves unique values." },
        { type: "manual", value: "Returns an array." },
        { type: "manual", value: "Works with empty input." },
      ],
    },
    {
      title: "Calculate Collection Statistics",
      instructions:
        "Return minimum, maximum, and average values from a number collection.",
      starterCode:
`function solve(values) {
  // Calculate statistics.
}`,
      solution:
`function solve(values) {
  if (!values.length) {
    return {
      min: null,
      max: null,
      average: null,
    };
  }

  const sum = values.reduce(
    (total, value) => total + value,
    0
  );

  return {
    min: Math.min(...values),
    max: Math.max(...values),
    average: sum / values.length,
  };
}`,
      checks: [
        { type: "contains", value: "Math.min" },
        { type: "contains", value: "Math.max" },
        { type: "manual", value: "Handles empty collections." },
        { type: "manual", value: "Calculates minimum." },
        { type: "manual", value: "Calculates maximum." },
        { type: "manual", value: "Calculates average." },
      ],
    },
    {
      title: "Group Records by Category",
      instructions:
        "Group a collection of records by their category property.",
      starterCode:
`function solve(items) {
  // Group items.
}`,
      solution:
`function solve(items) {
  return items.reduce((groups, item) => {
    const category = item.category;

    if (!groups[category]) {
      groups[category] = [];
    }

    groups[category].push(item);
    return groups;
  }, {});
}`,
      checks: [
        { type: "contains", value: "reduce" },
        { type: "contains", value: "category" },
        { type: "manual", value: "Creates category groups." },
        { type: "manual", value: "Preserves original records." },
        { type: "manual", value: "Handles new categories." },
        { type: "manual", value: "Returns an object." },
      ],
    },
    {
      title: "Build a Collection Processing Utility",
      instructions:
        "Filter active records, transform their names, and return a sorted collection.",
      starterCode:
`function solve(users) {
  // Process users.
}`,
      solution:
`function solve(users) {
  return users
    .filter((user) => user.active)
    .map((user) => ({
      id: user.id,
      name: user.name.trim().toUpperCase(),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}`,
      checks: [
        { type: "contains", value: "filter" },
        { type: "contains", value: "sort" },
        { type: "manual", value: "Filters active records." },
        { type: "manual", value: "Transforms names." },
        { type: "manual", value: "Sorts results." },
        { type: "manual", value: "Returns clean records." },
      ],
    },
  ]),

  quickChecks: createQuickChecks(
    "Arrays, Objects & Collections"
  ),
};

const errorHandlingDebugging = {
  id: "error-handling-debugging",
  title: "Error Handling, Debugging & Defensive Programming",
  description:
    "Detect, prevent, investigate, and safely handle failures using validation, exceptions, debugging, and defensive programming.",

  lesson: {
    sections: lessonSections(
      "Errors occur when software receives invalid input, encounters unexpected conditions, or contains incorrect logic. Error handling allows software to respond safely instead of failing unpredictably.",
      "Reliable software must expect failures. Defensive programming reduces the chance that invalid data or unexpected states will cause crashes or corrupt results.",
      "Programs can validate input, throw errors, catch exceptions, log useful information, and return safe fallback results. Debugging identifies the cause of unexpected behavior.",
      "JavaScript provides try, catch, finally, throw, Error objects, console debugging, and browser or editor debugging tools.",
      "Validation should happen close to system boundaries. Errors should contain useful context without exposing sensitive information. Catch only errors that can be handled meaningfully.",
      "Examples include invalid API input, failed database operations, malformed JSON, missing configuration, and unavailable services.",
      "Use error handling around operations that can fail, especially network requests, file operations, database access, authentication, and user input.",
      "Common mistakes include swallowing errors, logging passwords or tokens, using empty catch blocks, returning misleading success responses, and relying only on happy-path testing.",
      "Production applications use centralized error handling, structured logs, monitoring, validation, retries, timeouts, and clear user-facing error messages."
    ),
  },

  practicals: createPracticals("error-handling-debugging", [
    {
      title: "Validate Numeric Input",
      instructions:
        "Validate that an input is a finite non-negative number.",
      starterCode:
`function solve(value) {
  // Validate input.
}`,
      solution:
`function solve(value) {
  if (!Number.isFinite(value)) {
    return { valid: false, error: "Invalid number" };
  }

  if (value < 0) {
    return { valid: false, error: "Negative value" };
  }

  return { valid: true, value };
}`,
      checks: [
        { type: "contains", value: "Number.isFinite" },
        { type: "contains", value: "valid" },
        { type: "manual", value: "Rejects non-numeric values." },
        { type: "manual", value: "Rejects negative values." },
        { type: "manual", value: "Returns a useful error." },
        { type: "manual", value: "Accepts valid input." },
      ],
    },
    {
      title: "Safely Parse JSON",
      instructions:
        "Parse a JSON string and return a safe result when parsing fails.",
      starterCode:
`function solve(input) {
  // Parse JSON safely.
}`,
      solution:
`function solve(input) {
  try {
    return {
      success: true,
      data: JSON.parse(input),
    };
  } catch (error) {
    return {
      success: false,
      error: "Invalid JSON",
    };
  }
}`,
      checks: [
        { type: "contains", value: "try" },
        { type: "contains", value: "JSON.parse" },
        { type: "manual", value: "Handles malformed JSON." },
        { type: "manual", value: "Returns parsed data." },
        { type: "manual", value: "Does not expose raw error details." },
        { type: "manual", value: "Uses a clear result structure." },
      ],
    },
    {
      title: "Build a Safe Division Function",
      instructions:
        "Create a division utility that rejects invalid divisors.",
      starterCode:
`function solve(a, b) {
  // Safely divide.
}`,
      solution:
`function solve(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error("Inputs must be numbers");
  }

  if (b === 0) {
    throw new Error("Division by zero");
  }

  return a / b;
}`,
      checks: [
        { type: "contains", value: "throw" },
        { type: "contains", value: "Division by zero" },
        { type: "manual", value: "Validates both inputs." },
        { type: "manual", value: "Rejects zero divisor." },
        { type: "manual", value: "Returns the quotient." },
        { type: "manual", value: "Uses meaningful error messages." },
      ],
    },
    {
      title: "Debug a Failing Collection Operation",
      instructions:
        "Safely process a collection while detecting malformed records.",
      starterCode:
`function solve(items) {
  // Validate and process items.
}`,
      solution:
`function solve(items) {
  if (!Array.isArray(items)) {
    throw new Error("Items must be an array");
  }

  return items.map((item) => {
    if (!item || typeof item.price !== "number") {
      throw new Error("Invalid item");
    }

    return item.price;
  });
}`,
      checks: [
        { type: "contains", value: "Array.isArray" },
        { type: "contains", value: "throw" },
        { type: "manual", value: "Validates collection type." },
        { type: "manual", value: "Validates item structure." },
        { type: "manual", value: "Returns processed values." },
        { type: "manual", value: "Fails clearly for invalid data." },
      ],
    },
    {
      title: "Create a Safe Configuration Reader",
      instructions:
        "Read required configuration values and return clear errors when values are missing.",
      starterCode:
`function solve(config) {
  // Validate configuration.
}`,
      solution:
`function solve(config) {
  const required = ["API_URL", "DATABASE_URL"];

  for (const key of required) {
    if (!config || !config[key]) {
      return {
        valid: false,
        error: \`Missing configuration: \${key}\`,
      };
    }
  }

  return {
    valid: true,
    config,
  };
}`,
      checks: [
        { type: "contains", value: "DATABASE_URL" },
        { type: "contains", value: "Missing configuration" },
        { type: "manual", value: "Checks required configuration." },
        { type: "manual", value: "Identifies missing values." },
        { type: "manual", value: "Returns clear results." },
        { type: "manual", value: "Avoids silent failure." },
      ],
    },
    {
      title: "Build a Defensive Service Wrapper",
      instructions:
        "Wrap an operation so failures are converted into a predictable result.",
      starterCode:
`function solve(operation) {
  // Execute operation safely.
}`,
      solution:
`function solve(operation) {
  try {
    const result = operation();

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    return {
      success: false,
      error: "Operation failed",
    };
  }
}`,
      checks: [
        { type: "contains", value: "try" },
        { type: "contains", value: "catch" },
        { type: "manual", value: "Executes the operation." },
        { type: "manual", value: "Handles thrown errors." },
        { type: "manual", value: "Returns predictable structure." },
        { type: "manual", value: "Does not expose sensitive internals." },
      ],
    },
  ]),

  quickChecks: createQuickChecks(
    "Error Handling, Debugging & Defensive Programming"
  ),
};

const algorithmsRecursionComplexity = {
  id: "algorithms-recursion-complexity",
  title: "Algorithms, Recursion & Complexity",
  description:
    "Develop algorithmic thinking, recursion, searching, sorting, and complexity analysis for efficient problem solving.",

  lesson: {
    sections: lessonSections(
      "An algorithm is a defined sequence of steps used to solve a problem. Algorithmic thinking focuses on correctness, efficiency, constraints, and trade-offs.",
      "Developers need to choose solutions that remain practical as data size grows. Complexity analysis helps compare approaches and understand performance costs.",
      "Algorithms process inputs through operations such as iteration, recursion, searching, sorting, partitioning, and dynamic decisions. Complexity describes how resource usage grows with input size.",
      "Common forms include iterative loops, recursive functions, linear search, binary search, sorting algorithms, and Big-O notation such as O(1), O(log n), O(n), and O(n²).",
      "Recursion requires a base case and a recursive case. Complexity should consider time and space, including the cost of recursive call stacks and auxiliary data structures.",
      "Examples include binary search, merge sort, factorial, tree traversal, duplicate detection, and optimization problems.",
      "Use algorithmic reasoning when performance matters or when a problem can be solved in multiple ways with different trade-offs.",
      "Common mistakes include missing recursion base cases, choosing inefficient nested loops, ignoring input constraints, and optimizing before measuring.",
      "Professional developers analyze performance bottlenecks, choose suitable data structures, profile real workloads, and balance readability with efficiency."
    ),
  },

  practicals: createPracticals("algorithms-recursion-complexity", [
    {
      title: "Implement Linear Search",
      instructions:
        "Search an array for a target value and return its index.",
      starterCode:
`function solve(values, target) {
  // Implement search.
}`,
      solution:
`function solve(values, target) {
  for (let index = 0; index < values.length; index += 1) {
    if (values[index] === target) {
      return index;
    }
  }

  return -1;
}`,
      checks: [
        { type: "contains", value: "for" },
        { type: "contains", value: "-1" },
        { type: "manual", value: "Finds existing values." },
        { type: "manual", value: "Returns -1 when absent." },
        { type: "manual", value: "Uses correct indexing." },
        { type: "manual", value: "Runs in linear time." },
      ],
    },
    {
      title: "Build a Recursive Factorial",
      instructions:
        "Implement factorial using recursion and a clear base case.",
      starterCode:
`function solve(number) {
  // Implement recursion.
}`,
      solution:
`function solve(number) {
  if (number < 0) return null;
  if (number <= 1) return 1;

  return number * solve(number - 1);
}`,
      checks: [
        { type: "contains", value: "solve(number - 1)" },
        { type: "contains", value: "return 1" },
        { type: "manual", value: "Has a base case." },
        { type: "manual", value: "Reduces the input." },
        { type: "manual", value: "Handles invalid negative input." },
        { type: "manual", value: "Returns correct factorial." },
      ],
    },
    {
      title: "Implement Binary Search",
      instructions:
        "Search a sorted array efficiently using binary search.",
      starterCode:
`function solve(values, target) {
  // Implement binary search.
}`,
      solution:
`function solve(values, target) {
  let left = 0;
  let right = values.length - 1;

  while (left <= right) {
    const middle = Math.floor((left + right) / 2);

    if (values[middle] === target) {
      return middle;
    }

    if (values[middle] < target) {
      left = middle + 1;
    } else {
      right = middle - 1;
    }
  }

  return -1;
}`,
      checks: [
        { type: "contains", value: "middle" },
        { type: "contains", value: "left" },
        { type: "manual", value: "Requires sorted input." },
        { type: "manual", value: "Reduces the search range." },
        { type: "manual", value: "Returns matching index." },
        { type: "manual", value: "Runs in logarithmic time." },
      ],
    },
    {
      title: "Compare Two Algorithm Approaches",
      instructions:
        "Implement a duplicate detector using a nested-loop approach and a Set-based approach.",
      starterCode:
`function nested(values) {
  // Implement nested-loop approach.
}

function usingSet(values) {
  // Implement Set-based approach.
}`,
      solution:
`function nested(values) {
  for (let i = 0; i < values.length; i += 1) {
    for (let j = i + 1; j < values.length; j += 1) {
      if (values[i] === values[j]) {
        return true;
      }
    }
  }

  return false;
}

function usingSet(values) {
  return new Set(values).size !== values.length;
}`,
      checks: [
        { type: "contains", value: "new Set" },
        { type: "contains", value: "nested" },
        { type: "manual", value: "Both approaches detect duplicates." },
        { type: "manual", value: "Nested approach is quadratic." },
        { type: "manual", value: "Set approach is generally linear." },
        { type: "manual", value: "Explains the trade-off." },
      ],
    },
    {
      title: "Implement a Simple Sorting Algorithm",
      instructions:
        "Sort numbers in ascending order using insertion sort.",
      starterCode:
`function solve(values) {
  // Implement insertion sort.
}`,
      solution:
`function solve(values) {
  const result = [...values];

  for (let i = 1; i < result.length; i += 1) {
    const current = result[i];
    let j = i - 1;

    while (j >= 0 && result[j] > current) {
      result[j + 1] = result[j];
      j -= 1;
    }

    result[j + 1] = current;
  }

  return result;
}`,
      checks: [
        { type: "contains", value: "while" },
        { type: "contains", value: "current" },
        { type: "manual", value: "Returns ascending order." },
        { type: "manual", value: "Does not mutate original input." },
        { type: "manual", value: "Handles empty arrays." },
        { type: "manual", value: "Uses insertion-sort logic." },
      ],
    },
    {
      title: "Analyze an Algorithm's Complexity",
      instructions:
        "Create a function and document its time and space complexity.",
      starterCode:
`function solve(values) {
  // Find the largest value.
}`,
      solution:
`function solve(values) {
  if (!values.length) return null;

  let largest = values[0];

  for (let index = 1; index < values.length; index += 1) {
    if (values[index] > largest) {
      largest = values[index];
    }
  }

  return largest;
}

// Time complexity: O(n)
// Auxiliary space: O(1)`,
      checks: [
        { type: "contains", value: "O(n)" },
        { type: "contains", value: "O(1)" },
        { type: "manual", value: "Finds the maximum correctly." },
        { type: "manual", value: "Uses one pass." },
        { type: "manual", value: "Uses constant auxiliary space." },
        { type: "manual", value: "Includes complexity documentation." },
      ],
    },
  ]),

  quickChecks: createQuickChecks(
    "Algorithms, Recursion & Complexity"
  ),
};

const cleanCodeRefactoring = {
  id: "clean-code-refactoring",
  title: "Clean Code, Refactoring & Coding Standards",
  description:
    "Write readable, maintainable code and improve existing implementations through refactoring, naming, structure, and standards.",

  lesson: {
    sections: lessonSections(
      "Clean code is code that is easy for another developer to understand, test, modify, and maintain. It uses meaningful names, focused functions, consistent structure, and appropriate abstraction.",
      "Most software is maintained longer than it is initially written. Readable code reduces defects, speeds onboarding, simplifies debugging, and makes future changes safer.",
      "Developers improve code through naming, extracting functions, removing duplication, simplifying conditions, separating responsibilities, and applying consistent formatting.",
      "Common practices include meaningful variable names, small functions, early returns, single responsibility, DRY principles, comments for intent, and automated formatting.",
      "Refactoring changes internal structure without changing intended external behavior. Tests should protect behavior while the code is being improved.",
      "Examples include splitting large functions, replacing repeated logic with utilities, simplifying nested conditions, and removing dead code.",
      "Use refactoring whenever code becomes difficult to understand, duplicated, overly coupled, or expensive to change.",
      "Common mistakes include over-abstraction, unclear abbreviations, giant functions, unnecessary comments, inconsistent formatting, and refactoring without tests.",
      "Professional teams use linters, formatters, code review, naming conventions, documentation, tests, and incremental refactoring as part of normal development."
    ),
  },

  practicals: createPracticals("clean-code-refactoring", [
    {
      title: "Improve Variable Naming",
      instructions:
        "Refactor unclear variable names into descriptive names without changing behavior.",
      starterCode:
`function solve(a, b) {
  const x = a * b;
  const y = x * 0.18;
  return x + y;
}`,
      solution:
`function solve(price, quantity) {
  const subtotal = price * quantity;
  const tax = subtotal * 0.18;
  return subtotal + tax;
}`,
      checks: [
        { type: "contains", value: "subtotal" },
        { type: "contains", value: "quantity" },
        { type: "manual", value: "Preserves behavior." },
        { type: "manual", value: "Uses descriptive names." },
        { type: "manual", value: "Makes tax calculation clear." },
        { type: "manual", value: "Improves readability." },
      ],
    },
    {
      title: "Extract a Reusable Function",
      instructions:
        "Refactor repeated discount calculations into a reusable function.",
      starterCode:
`function solve(a, b) {
  return a - a * 0.10 + b - b * 0.10;
}`,
      solution:
`function applyDiscount(amount, rate = 0.10) {
  return amount - amount * rate;
}

function solve(a, b) {
  return applyDiscount(a) + applyDiscount(b);
}`,
      checks: [
        { type: "contains", value: "applyDiscount" },
        { type: "contains", value: "return" },
        { type: "manual", value: "Removes duplicated logic." },
        { type: "manual", value: "Preserves calculation behavior." },
        { type: "manual", value: "Creates a focused function." },
        { type: "manual", value: "Allows configurable rate." },
      ],
    },
    {
      title: "Simplify Nested Conditions",
      instructions:
        "Refactor nested conditions using guard clauses.",
      starterCode:
`function solve(user) {
  if (user) {
    if (user.active) {
      if (user.verified) {
        return "Allowed";
      }
    }
  }

  return "Denied";
}`,
      solution:
`function solve(user) {
  if (!user) return "Denied";
  if (!user.active) return "Denied";
  if (!user.verified) return "Denied";

  return "Allowed";
}`,
      checks: [
        { type: "contains", value: "return" },
        { type: "contains", value: "!user" },
        { type: "manual", value: "Uses guard clauses." },
        { type: "manual", value: "Preserves behavior." },
        { type: "manual", value: "Reduces nesting." },
        { type: "manual", value: "Improves readability." },
      ],
    },
    {
      title: "Remove Unnecessary Duplication",
      instructions:
        "Refactor repeated validation logic into a helper function.",
      starterCode:
`function createUser(user) {
  if (!user.name || !user.email) {
    return false;
  }

  return true;
}

function updateUser(user) {
  if (!user.name || !user.email) {
    return false;
  }

  return true;
}`,
      solution:
`function isValidUser(user) {
  return Boolean(user?.name && user?.email);
}

function createUser(user) {
  return isValidUser(user);
}

function updateUser(user) {
  return isValidUser(user);
}`,
      checks: [
        { type: "contains", value: "isValidUser" },
        { type: "contains", value: "Boolean" },
        { type: "manual", value: "Removes duplicate validation." },
        { type: "manual", value: "Reuses helper function." },
        { type: "manual", value: "Handles missing user." },
        { type: "manual", value: "Preserves behavior." },
      ],
    },
    {
      title: "Refactor a Large Calculation",
      instructions:
        "Split a large billing function into smaller responsibilities.",
      starterCode:
`function solve(items, discountRate, taxRate) {
  // Calculate subtotal, discount, tax, and total.
}`,
      solution:
`function calculateSubtotal(items) {
  return items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
}

function applyDiscount(amount, rate) {
  return amount - amount * rate;
}

function applyTax(amount, rate) {
  return amount + amount * rate;
}

function solve(items, discountRate, taxRate) {
  const subtotal = calculateSubtotal(items);
  const discounted = applyDiscount(subtotal, discountRate);
  return applyTax(discounted, taxRate);
}`,
      checks: [
        { type: "contains", value: "calculateSubtotal" },
        { type: "contains", value: "applyDiscount" },
        { type: "manual", value: "Separates billing responsibilities." },
        { type: "manual", value: "Keeps calculations readable." },
        { type: "manual", value: "Preserves expected behavior." },
        { type: "manual", value: "Uses reusable functions." },
      ],
    },
    {
      title: "Apply Production Coding Standards",
      instructions:
        "Create a small clean service function using validation, meaningful naming, and predictable output.",
      starterCode:
`function solve(data) {
  // Build a production-style function.
}`,
      solution:
`function calculateOrderTotal(items) {
  if (!Array.isArray(items)) {
    throw new Error("Items must be an array");
  }

  const subtotal = items.reduce(
    (total, item) => {
      if (
        !item ||
        typeof item.price !== "number" ||
        typeof item.quantity !== "number"
      ) {
        throw new Error("Invalid item");
      }

      return total + item.price * item.quantity;
    },
    0
  );

  return {
    subtotal,
    itemCount: items.length,
  };
}`,
      checks: [
        { type: "contains", value: "calculateOrderTotal" },
        { type: "contains", value: "Array.isArray" },
        { type: "manual", value: "Validates input." },
        { type: "manual", value: "Uses meaningful naming." },
        { type: "manual", value: "Handles malformed items." },
        { type: "manual", value: "Returns predictable output." },
      ],
    },
  ]),

  quickChecks: createQuickChecks(
    "Clean Code, Refactoring & Coding Standards"
  ),
};

const programmingFundamentals = {
  id: "programming-fundamentals",
  name: "Programming Fundamentals",
  icon: "💻",
  description:
    "Build strong programming foundations through problem solving, data handling, control flow, functions, debugging, algorithms, and clean coding practices.",
  levels: [
    {
      id: "basic",
      name: "Basic",
      description:
        "Learn the foundations of programming and structured problem solving.",
      topics: [
        programmingConceptsProblemSolving,
        variablesDataTypesOperators,
      ],
    },
    {
      id: "core",
      name: "Core",
      description:
        "Develop control flow, functions, loops, and modular programming skills.",
      topics: [
        conditionalStatementsControlFlow,
        loopsFunctionsModularProgramming,
      ],
    },
    {
      id: "intermediate",
      name: "Intermediate",
      description:
        "Work confidently with structured data and safer program execution.",
      topics: [
        arraysObjectsCollections,
        errorHandlingDebugging,
      ],
    },
    {
      id: "advanced",
      name: "Advanced",
      description:
        "Develop algorithmic thinking and understand performance trade-offs.",
      topics: [
        algorithmsRecursionComplexity,
      ],
    },
    {
      id: "industry",
      name: "Industry",
      description:
        "Apply professional coding standards and maintainable development practices.",
      topics: [
        cleanCodeRefactoring,
      ],
    },
  ],
};

export default programmingFundamentals;