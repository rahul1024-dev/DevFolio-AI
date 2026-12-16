// Data Structures & Algorithms
// Software Developer Internship Curriculum
//
// Curriculum contract:
// Each major topic is a complete learning chapter designed to take a
// beginner from zero knowledge toward practical, intermediate, advanced,
// problem-solving, and industry-ready application.
//
// Every topic contains:
// - detailed subtopics
// - 9 lesson sections
// - 6 progressive practicals
// - 6 topic-specific quick checks

const PRACTICAL_LEVELS = [
  "Beginner",
  "Basic",
  "Intermediate",
  "Advanced",
  "Problem Solving",
  "Industry / Real-World",
];

const lessonSections = ({
  topic,
  explanation,
  whyUsed,
  howWorks,
  syntaxStructure,
  syntaxExplanation,
  examples,
  whenWhere,
  commonMistakes,
  realWorld,
}) => [
  {
    title: "Explanation",
    content: explanation,
  },
  {
    title: "Why it is used",
    content: whyUsed,
  },
  {
    title: "How it works",
    content: howWorks,
  },
  {
    title: "Syntax / structure",
    content: syntaxStructure,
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
    content: whenWhere,
  },
  {
    title: "Common mistakes",
    content: commonMistakes,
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
    difficulty: PRACTICAL_LEVELS[index],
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

const dataStructuresAlgorithms = {
  id: "data-structures-algorithms",
  name: "Data Structures & Algorithms",
  icon: "🧩",
  description:
    "Learn data structures, algorithms, complexity analysis, problem-solving patterns, optimization, and real-world software engineering applications from beginner to industry level.",

  levels: [
    {
      id: "basic",
      name: "Basic",
      description:
        "Build the foundations required to understand how data is represented, stored, accessed, and processed.",

      topics: [
        {
          id: "data-structures-fundamentals",
          title: "Data Structures Fundamentals",
          description:
            "Build a strong foundation in data structures, data representation, operations, complexity, linear and non-linear structures, and structure selection.",

          subtopics: [
            "What is a data structure",
            "Why data structures matter",
            "Data and information",
            "Primitive and non-primitive data",
            "Abstract data types",
            "Data structure operations",
            "Access operations",
            "Insertion operations",
            "Deletion operations",
            "Searching operations",
            "Traversal operations",
            "Updating data",
            "Sorting data",
            "Linear data structures",
            "Non-linear data structures",
            "Static data structures",
            "Dynamic data structures",
            "Homogeneous structures",
            "Heterogeneous structures",
            "Arrays",
            "Linked lists",
            "Stacks",
            "Queues",
            "Hash tables",
            "Trees",
            "Graphs",
            "Heaps",
            "Sets",
            "Maps",
            "Choosing a data structure",
            "Time complexity of operations",
            "Space complexity",
            "Trade-offs",
            "Memory usage",
            "Data locality",
            "Mutable and immutable data",
            "References and values",
            "Edge cases",
            "Input constraints",
            "Data structure selection in real projects",
          ],

          lesson: {
            sections: lessonSections({
              topic: "Data Structures Fundamentals",
              explanation:
                "A data structure is a systematic way of organizing, storing, and accessing data so that a program can perform required operations correctly and efficiently. Data structures include arrays, linked lists, stacks, queues, hash tables, trees, heaps, graphs, maps, and sets. Each structure has different strengths, memory requirements, and operation costs. A beginner should learn not only what each structure is, but also which operations it supports efficiently and why one structure may be better than another for a particular problem.",

              whyUsed:
                "Software constantly works with collections of information such as users, products, messages, files, transactions, tasks, and relationships. Choosing an appropriate data structure can make searching, inserting, deleting, sorting, grouping, and processing information much more efficient. A poor choice can cause unnecessary memory usage, slow execution, complicated code, or scalability problems.",

              howWorks:
                "Start by identifying what data must be stored and what operations the application performs most frequently. Then choose a structure whose representation and operations fit those requirements. For example, indexed access is naturally supported by arrays, last-in-first-out processing fits stacks, first-in-first-out processing fits queues, key-based lookup fits hash tables, hierarchical relationships fit trees, and many-to-many relationships fit graphs.",

              syntaxStructure:
                "The syntax depends on the programming language. In JavaScript, common structures include Array, Set, Map, object-based collections, classes for linked structures, and custom implementations of stacks, queues, trees, and graphs. The important part is understanding the underlying representation and the operations rather than memorizing language-specific syntax.",

              syntaxExplanation:
                "When studying a data structure, identify the stored data, how individual elements are located, how elements are added or removed, how the structure is traversed, and what each operation costs. Also determine whether the structure stores values directly or references other objects or nodes.",

              examples:
                "an array for ordered records, a stack for undo operations, a queue for incoming jobs, a Map for user lookup by ID, a Set for unique tags, a tree for hierarchical categories, and a graph for relationships between connected entities",

              whenWhere:
                "Use data structures whenever an application needs to store multiple related values or efficiently perform repeated operations on collections. The correct choice depends on access patterns, data size, update frequency, ordering requirements, uniqueness requirements, relationships, and performance constraints.",

              commonMistakes:
                "Common mistakes include selecting a structure only because it is familiar, ignoring operation complexity, confusing logical behavior with implementation details, forgetting empty or very large inputs, mutating data unexpectedly, and failing to consider memory usage.",

              realWorld:
                "Data structures are present throughout production software. Applications use collections for users and products, queues for background jobs, hash-based structures for caches and indexes, trees for hierarchical information, graphs for relationships and dependencies, and specialized structures for high-performance systems.",
            }),
          },

          practicals: createPracticals("data-structures-fundamentals", [
            {
              title: "Identify Data Structures",
              instructions:
                "For five real programming problems, select the most appropriate data structure and explain why.",
              starterCode:
                `// Problem 1: Browser undo history
// Problem 2: User lookup by ID
// Problem 3: Print jobs
// Problem 4: Product categories
// Problem 5: Social connections
`,
              solution:
                `// Example:
// Browser undo history -> Stack
// User lookup by ID -> Map / Hash Table
// Print jobs -> Queue
// Product categories -> Tree
// Social connections -> Graph
`,
              checks: [
                { type: "contains", value: "Stack" },
                { type: "contains", value: "Map" },
              ],
            },
            {
              title: "Implement Basic Collection Operations",
              instructions:
                "Create a collection and demonstrate insertion, access, update, search, and deletion.",
              starterCode:
                `const values = [];

// Implement collection operations here.
`,
              solution:
                `const values = [10, 20, 30];

values.push(40);
console.log(values[1]);

values[1] = 25;

console.log(values.includes(25));

values.splice(0, 1);

console.log(values);
`,
              checks: [
                { type: "contains", value: "push" },
                { type: "contains", value: "splice" },
              ],
            },
            {
              title: "Compare Data Structures",
              instructions:
                "Compare an array, stack, queue, Map, Set, tree, and graph based on their typical operations and use cases.",
              starterCode:
                `// Write your comparison here.
`,
              solution:
                `// Array -> indexed collection
// Stack -> LIFO
// Queue -> FIFO
// Map -> key-value lookup
// Set -> unique values
// Tree -> hierarchy
// Graph -> relationships
`,
              checks: [
                { type: "contains", value: "LIFO" },
                { type: "contains", value: "FIFO" },
              ],
            },
            {
              title: "Analyze Operation Costs",
              instructions:
                "Write the approximate complexity of common operations and explain why complexity matters.",
              starterCode:
                `// Array access:
// Array search:
// Hash lookup:
// Stack push:
// Queue operation:
`,
              solution:
                `// Array indexed access -> O(1)
// Linear array search -> O(n)
// Average hash lookup -> O(1)
// Stack push -> O(1)
// Queue behavior depends on implementation
`,
              checks: [
                { type: "contains", value: "O(1)" },
                { type: "contains", value: "O(n)" },
              ],
            },
            {
              title: "Choose Structures for an Application",
              instructions:
                "Design the data layer for a small task-management application and justify each structure.",
              starterCode:
                `// Users:
// Tasks:
// Completed task IDs:
// Task dependencies:
// Recent actions:
`,
              solution:
                `// Users -> Map
// Tasks -> Array or Map
// Completed task IDs -> Set
// Task dependencies -> Graph
// Recent actions -> Stack
`,
              checks: [
                { type: "contains", value: "Map" },
                { type: "contains", value: "Graph" },
              ],
            },
            {
              title: "Data Structure Design Review",
              instructions:
                "Write a technical review explaining structure selection, operations, complexity, memory considerations, and edge cases for a small application.",
              starterCode:
                `// Structure selection:
// Required operations:
// Time complexity:
// Space considerations:
// Edge cases:
// Reasoning:
`,
              solution:
                `// Structure selection: Map for key-based lookup
// Required operations: insert, update, lookup, delete
// Time complexity: average O(1) lookup
// Space considerations: additional storage for entries
// Edge cases: missing keys and empty collections
// Reasoning: optimized for frequent key-based access
`,
              checks: [
                { type: "contains", value: "complexity" },
                { type: "contains", value: "Edge" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What is a data structure?",
              answer:
                "A way to organize and store data so required operations can be performed effectively.",
            },
            {
              question: "What should determine structure selection?",
              answer:
                "Required operations, constraints, performance, memory, ordering, and maintainability.",
            },
            {
              question: "What is a linear data structure?",
              answer:
                "A structure whose elements are organized in a sequential relationship.",
            },
            {
              question: "Give two non-linear structures.",
              answer: "Trees and graphs.",
            },
            {
              question: "Why does complexity matter?",
              answer:
                "It helps predict how time and memory usage change as input grows.",
            },
            {
              question: "Should the fastest structure always be chosen?",
              answer:
                "No. Correctness, memory, simplicity, constraints, and maintainability also matter.",
            },
          ]),
        },

        {
          id: "arrays-and-strings",
          title: "Arrays & Strings",
          description:
            "Master arrays and strings from basic representation through advanced problem-solving patterns used frequently in software development and technical interviews.",

          subtopics: [
            "Array fundamentals",
            "Array indexing",
            "Array length",
            "Array traversal",
            "Array initialization",
            "Array access",
            "Array update",
            "Array insertion",
            "Array deletion",
            "Linear search",
            "Binary search",
            "Array copying",
            "Shallow copy",
            "Deep copy",
            "Array concatenation",
            "Array splitting",
            "Array merging",
            "Array reversal",
            "Array rotation",
            "Sorting arrays",
            "Filtering arrays",
            "Mapping arrays",
            "Reducing arrays",
            "Frequency counting",
            "Duplicate detection",
            "Two pointers",
            "Sliding window",
            "Prefix sums",
            "Subarrays",
            "Subsequences",
            "2D arrays",
            "Multidimensional arrays",
            "Jagged arrays",
            "Dynamic arrays",
            "Sparse arrays",
            "Nested arrays",
            "String fundamentals",
            "Character indexing",
            "String traversal",
            "String comparison",
            "String searching",
            "String slicing",
            "String splitting",
            "String joining",
            "String reversal",
            "Palindrome checking",
            "Anagram detection",
            "Character frequency",
            "String normalization",
            "Parsing strings",
            "Pattern matching",
            "String complexity",
            "Immutable strings",
            "Array and string edge cases",
          ],

          lesson: {
            sections: lessonSections({
              topic: "Arrays & Strings",
              explanation:
                "Arrays store ordered collections of values that can usually be accessed using numeric indexes. Strings represent sequences of characters and are one of the most frequently processed data types in programming. Together, arrays and strings form the foundation of many programming problems because they support traversal, searching, transformation, comparison, counting, ordering, and pattern-based problem solving.",

              whyUsed:
                "Arrays are useful when values have an order and programs need to iterate over or access elements by position. Strings are essential for names, messages, identifiers, URLs, files, commands, user input, and structured text. Many real applications process arrays returned from APIs and strings received from users or external systems.",

              howWorks:
                "An array associates elements with positions called indexes. A program can traverse those positions, read or update elements, search for values, and transform the collection. String processing works similarly by examining characters or substrings. More advanced solutions use patterns such as two pointers, sliding windows, prefix sums, frequency maps, and sorting.",

              syntaxStructure:
                "In JavaScript, arrays use square brackets such as `[10, 20, 30]` and zero-based indexes. Strings can be created with single quotes, double quotes, or template literals. Common operations include indexing, length, push, pop, slice, splice, map, filter, reduce, split, join, includes, indexOf, and substring-related methods.",

              syntaxExplanation:
                "Array indexes normally begin at zero, so the first element is at index 0 and the last element is at length minus one. String operations often create new strings because strings are immutable in JavaScript. Developers must understand whether an operation changes the original array or creates a new value.",

              examples:
                "finding the maximum value, removing duplicates, reversing an array, rotating elements, counting frequencies, checking a palindrome, detecting an anagram, finding a target with binary search, and finding the longest substring satisfying a condition",

              whenWhere:
                "Use arrays for ordered collections and strings for textual sequences. Advanced patterns become useful when input sizes grow or when a straightforward nested-loop solution is too slow. Always inspect the constraints before selecting an algorithm.",

              commonMistakes:
                "Frequent mistakes include off-by-one errors, accessing invalid indexes, modifying an array while traversing it incorrectly, confusing slice with splice, forgetting empty input, mishandling duplicate values, assuming strings are mutable, and using nested loops when a linear-time approach is possible.",

              realWorld:
                "Arrays and strings are used in API responses, database results, search features, form processing, logs, file handling, configuration, user interfaces, data transformation, validation, and algorithmic components throughout production applications.",
            }),
          },

          practicals: createPracticals("arrays-and-strings", [
            {
              title: "Array Traversal",
              instructions:
                "Create an array and print each element using a loop while correctly handling its indexes.",
              starterCode:
                `const numbers = [10, 20, 30, 40, 50];

// Traverse the array.
`,
              solution:
                `const numbers = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i += 1) {
  console.log(numbers[i]);
}
`,
              checks: [
                { type: "contains", value: "numbers.length" },
              ],
            },
            {
              title: "Find Maximum and Minimum",
              instructions:
                "Write a function that finds both the maximum and minimum values without relying on sorting.",
              starterCode:
                `function findMinMax(numbers) {
  // Implement here.
}
`,
              solution:
                `function findMinMax(numbers) {
  if (numbers.length === 0) return null;

  let minimum = numbers[0];
  let maximum = numbers[0];

  for (const number of numbers) {
    if (number < minimum) minimum = number;
    if (number > maximum) maximum = number;
  }

  return { minimum, maximum };
}
`,
              checks: [
                { type: "contains", value: "minimum" },
                { type: "contains", value: "maximum" },
              ],
            },
            {
              title: "Reverse an Array and String",
              instructions:
                "Implement functions that reverse an array and a string while considering whether the original value should be modified.",
              starterCode:
                `function reverseArray(values) {
  // Implement here.
}

function reverseString(value) {
  // Implement here.
}
`,
              solution:
                `function reverseArray(values) {
  return [...values].reverse();
}

function reverseString(value) {
  return value.split("").reverse().join("");
}
`,
              checks: [
                { type: "contains", value: "reverse" },
                { type: "contains", value: "split" },
              ],
            },
            {
              title: "Frequency Counter",
              instructions:
                "Count the frequency of every character in a string and return the result.",
              starterCode:
                `function characterFrequency(value) {
  // Implement here.
}
`,
              solution:
                `function characterFrequency(value) {
  const frequency = {};

  for (const character of value) {
    frequency[character] = (frequency[character] || 0) + 1;
  }

  return frequency;
}
`,
              checks: [
                { type: "contains", value: "frequency" },
              ],
            },
            {
              title: "Two-Pointer Palindrome",
              instructions:
                "Check whether a string is a palindrome using two pointers rather than creating a reversed copy.",
              starterCode:
                `function isPalindrome(value) {
  // Implement here.
}
`,
              solution:
                `function isPalindrome(value) {
  let left = 0;
  let right = value.length - 1;

  while (left < right) {
    if (value[left] !== value[right]) {
      return false;
    }

    left += 1;
    right -= 1;
  }

  return true;
}
`,
              checks: [
                { type: "contains", value: "left" },
                { type: "contains", value: "right" },
              ],
            },
            {
              title: "Sliding Window Problem",
              instructions:
                "Find the maximum sum of a contiguous subarray of a fixed window size using a sliding-window approach.",
              starterCode:
                `function maxWindowSum(values, windowSize) {
  // Implement here.
}
`,
              solution:
                `function maxWindowSum(values, windowSize) {
  if (
    windowSize <= 0 ||
    windowSize > values.length
  ) {
    return null;
  }

  let windowSum = 0;

  for (let i = 0; i < windowSize; i += 1) {
    windowSum += values[i];
  }

  let maximum = windowSum;

  for (let i = windowSize; i < values.length; i += 1) {
    windowSum += values[i];
    windowSum -= values[i - windowSize];
    maximum = Math.max(maximum, windowSum);
  }

  return maximum;
}
`,
              checks: [
                { type: "contains", value: "windowSize" },
                { type: "contains", value: "Math.max" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What is an array index?",
              answer:
                "A numeric position used to access an element in an indexed collection.",
            },
            {
              question: "What is the usual first JavaScript array index?",
              answer: "0.",
            },
            {
              question: "What is a two-pointer technique?",
              answer:
                "A pattern that uses two positions to process a sequence efficiently.",
            },
            {
              question: "What is a sliding window?",
              answer:
                "A technique that maintains a moving range over a sequence.",
            },
            {
              question: "What is a prefix sum?",
              answer:
                "A cumulative representation that allows certain range-sum queries to be answered efficiently.",
            },
            {
              question: "What should array problems consider?",
              answer:
                "Indexes, empty input, duplicates, boundaries, constraints, and time and space complexity.",
            },
          ]),
        },
      ],
    },

    {
      id: "core",
      name: "Core",
      description:
        "Build practical linear and hash-based data structure skills used in common software development and problem-solving tasks.",

      topics: [
        {
          id: "linked-lists-stacks-queues",
          title: "Linked Lists, Stacks & Queues",
          description:
            "Learn linked lists, stacks, queues, their internal structure, operations, complexity, implementation techniques, and real-world applications.",

          subtopics: [
            "Linked-list fundamentals",
            "Nodes",
            "References and pointers",
            "Head and tail",
            "Singly linked lists",
            "Doubly linked lists",
            "Circular linked lists",
            "Linked-list traversal",
            "Insertion at the beginning",
            "Insertion at the end",
            "Insertion at a position",
            "Deletion from the beginning",
            "Deletion from the end",
            "Deletion by value",
            "Searching linked lists",
            "Updating linked-list nodes",
            "Reversing a linked list",
            "Finding the middle node",
            "Detecting cycles",
            "Removing cycles",
            "Merging linked lists",
            "Comparing linked lists",
            "Linked-list complexity",
            "Stack fundamentals",
            "LIFO principle",
            "Stack push",
            "Stack pop",
            "Stack peek",
            "Stack size",
            "Stack overflow",
            "Stack underflow",
            "Array-based stacks",
            "Linked-list stacks",
            "Queue fundamentals",
            "FIFO principle",
            "Queue enqueue",
            "Queue dequeue",
            "Queue front",
            "Queue rear",
            "Queue overflow",
            "Queue underflow",
            "Array-based queues",
            "Linked-list queues",
            "Circular queues",
            "Deque",
            "Priority queue introduction",
            "Stack and queue complexity",
            "Undo and redo systems",
            "Browser history",
            "Task scheduling",
            "Expression evaluation",
            "Balanced parentheses",
            "Call stack",
            "Recursion and stack memory",
            "Producer-consumer workflows",
            "Edge cases",
          ],

          lesson: {
            sections: lessonSections({
              topic: "Linked Lists, Stacks & Queues",
              explanation:
                "Linked lists, stacks, and queues are fundamental linear data structures, but they organize and process information differently. Linked lists connect nodes using references, stacks follow Last In First Out behavior, and queues follow First In First Out behavior. Understanding their internal representation helps developers select the right structure and implement operations correctly rather than treating them as black boxes.",

              whyUsed:
                "These structures solve problems where insertion, deletion, ordering, or processing behavior matters more than simple indexed access. Stacks are useful when the most recent item must be processed first, while queues are useful when work should normally be processed in arrival order. Linked lists provide flexible node-based storage and can support insertion and deletion without shifting an entire contiguous collection.",

              howWorks:
                "A linked list stores nodes where each node contains a value and one or more references to other nodes. A stack exposes operations such as push, pop, and peek around the top element. A queue exposes enqueue and dequeue around the rear and front. The implementation can use arrays, linked nodes, or specialized structures depending on the language and performance requirements.",

              syntaxStructure:
                "A linked-list node commonly contains `value` and `next`, while a doubly linked node contains `value`, `next`, and `previous`. A stack can be implemented with an array and use push and pop. A queue can use an array, but repeatedly removing from the beginning of a JavaScript array can be inefficient for large workloads, so production implementations may use a head index or linked structure.",

              syntaxExplanation:
                "For linked lists, the head identifies the first node and the tail may identify the final node. Traversal follows references until a null reference is reached. For stacks, push adds to the top and pop removes the top. For queues, enqueue adds to the rear and dequeue removes from the front. Always define behavior for empty structures.",

              examples:
                "creating linked-list nodes, inserting and deleting nodes, reversing a list, implementing a stack, implementing a queue, checking balanced parentheses, simulating browser history, processing tasks in arrival order, and building an undo system",

              whenWhere:
                "Use linked lists when node-based relationships and flexible insertion or deletion are useful. Use stacks for undo, recursion-related processing, parsing, backtracking, and nested operations. Use queues for job processing, event handling, buffering, scheduling, and workflows where items should generally be processed in arrival order.",

              commonMistakes:
                "Common mistakes include losing the head reference, breaking links during insertion or deletion, forgetting null checks, creating infinite linked-list loops, confusing LIFO with FIFO, removing from an empty structure, and implementing queues with unnecessarily expensive operations.",

              realWorld:
                "Stacks appear in browser navigation, undo systems, expression evaluation, function-call management, and backtracking. Queues appear in background jobs, request processing, print systems, messaging, scheduling, and producer-consumer workflows. Linked structures are useful in caches, internal collections, memory-oriented systems, and custom data structures.",
            }),
          },

          practicals: createPracticals("linked-lists-stacks-queues", [
            {
              title: "Create a Linked-List Node",
              instructions:
                "Create a node containing a value and a reference to the next node.",
              starterCode:
                `class Node {
  // Implement here.
}
`,
              solution:
                `class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}
`,
              checks: [
                { type: "contains", value: "next" },
                { type: "contains", value: "constructor" },
              ],
            },
            {
              title: "Traverse a Linked List",
              instructions:
                "Create several linked-list nodes and traverse them from the head to the final node.",
              starterCode:
                `class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

// Create and traverse the list.
`,
              solution:
                `const first = new Node(10);
const second = new Node(20);
const third = new Node(30);

first.next = second;
second.next = third;

let current = first;

while (current !== null) {
  console.log(current.value);
  current = current.next;
}
`,
              checks: [
                { type: "contains", value: "current" },
                { type: "contains", value: "next" },
              ],
            },
            {
              title: "Implement a Stack",
              instructions:
                "Implement push, pop, peek, and isEmpty operations for a stack.",
              starterCode:
                `class Stack {
  // Implement here.
}
`,
              solution:
                `class Stack {
  constructor() {
    this.items = [];
  }

  push(value) {
    this.items.push(value);
  }

  pop() {
    return this.items.pop();
  }

  peek() {
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }
}
`,
              checks: [
                { type: "contains", value: "push" },
                { type: "contains", value: "pop" },
                { type: "contains", value: "peek" },
              ],
            },
            {
              title: "Implement a Queue",
              instructions:
                "Implement a queue with enqueue, dequeue, front, and isEmpty operations.",
              starterCode:
                `class Queue {
  // Implement here.
}
`,
              solution:
                `class Queue {
  constructor() {
    this.items = [];
    this.frontIndex = 0;
  }

  enqueue(value) {
    this.items.push(value);
  }

  dequeue() {
    if (this.isEmpty()) return undefined;

    const value = this.items[this.frontIndex];
    this.frontIndex += 1;
    return value;
  }

  front() {
    return this.isEmpty()
      ? undefined
      : this.items[this.frontIndex];
  }

  isEmpty() {
    return this.frontIndex >= this.items.length;
  }
}
`,
              checks: [
                { type: "contains", value: "enqueue" },
                { type: "contains", value: "dequeue" },
              ],
            },
            {
              title: "Reverse a Linked List",
              instructions:
                "Reverse a singly linked list iteratively by changing the node references.",
              starterCode:
                `function reverseList(head) {
  // Implement here.
}
`,
              solution:
                `function reverseList(head) {
  let previous = null;
  let current = head;

  while (current !== null) {
    const next = current.next;
    current.next = previous;
    previous = current;
    current = next;
  }

  return previous;
}
`,
              checks: [
                { type: "contains", value: "previous" },
                { type: "contains", value: "current.next" },
              ],
            },
            {
              title: "Balanced Parentheses",
              instructions:
                "Use a stack to determine whether opening and closing brackets are properly balanced.",
              starterCode:
                `function isBalanced(value) {
  // Implement here.
}
`,
              solution:
                `function isBalanced(value) {
  const stack = [];
  const pairs = {
    ")": "(",
    "]": "[",
    "}": "{",
  };

  for (const character of value) {
    if ("([{".includes(character)) {
      stack.push(character);
    } else if (")]}".includes(character)) {
      if (stack.pop() !== pairs[character]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}
`,
              checks: [
                { type: "contains", value: "stack" },
                { type: "contains", value: "pairs" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What does LIFO mean?",
              answer: "Last In, First Out.",
            },
            {
              question: "What does FIFO mean?",
              answer: "First In, First Out.",
            },
            {
              question: "What does a linked-list node contain?",
              answer:
                "A value and one or more references to other nodes.",
            },
            {
              question: "What operation adds to a stack?",
              answer: "Push.",
            },
            {
              question: "What operation removes from a queue?",
              answer: "Dequeue.",
            },
            {
              question: "Why are stacks useful for parentheses?",
              answer:
                "The most recently opened bracket must be matched first.",
            },
          ]),
        },

        {
          id: "hash-tables-and-sets",
          title: "Hash Tables & Sets",
          description:
            "Understand hashing, key-value storage, sets, collisions, lookup complexity, frequency counting, caching, grouping, and real-world lookup systems.",

          subtopics: [
            "Hash table fundamentals",
            "Hashing",
            "Hash functions",
            "Keys and values",
            "Buckets",
            "Hash indexes",
            "Average lookup complexity",
            "Worst-case lookup",
            "Collisions",
            "Collision handling",
            "Separate chaining",
            "Open addressing",
            "Linear probing",
            "Quadratic probing",
            "Double hashing",
            "Load factor",
            "Resizing",
            "Rehashing",
            "Map structures",
            "Set structures",
            "Unique values",
            "Membership testing",
            "Insertion",
            "Deletion",
            "Lookup",
            "Frequency counting",
            "Counting duplicates",
            "Grouping values",
            "Caching",
            "Memoization",
            "Indexing",
            "Deduplication",
            "Two-sum pattern",
            "Anagram detection",
            "Visited sets",
            "Graph traversal support",
            "Key design",
            "Hashable values",
            "Object keys",
            "Map versus object",
            "Set versus array",
            "Memory trade-offs",
            "Collision implications",
            "Security considerations",
            "Cache invalidation",
            "Edge cases",
            "Missing keys",
            "Duplicate keys",
            "Large datasets",
          ],

          lesson: {
            sections: lessonSections({
              topic: "Hash Tables & Sets",
              explanation:
                "Hash tables organize data around keys and are designed to provide fast lookup, insertion, and deletion in typical cases. A hash function transforms a key into a hash value that helps determine where the associated value is stored. Sets use similar hashing ideas but focus on unique values and membership checks rather than key-value pairs.",

              whyUsed:
                "Hash-based structures are extremely useful when a program repeatedly needs to find information by an identifier, check whether something exists, count frequencies, remove duplicates, group records, or cache previously calculated results. They often reduce operations that would otherwise require scanning an entire collection.",

              howWorks:
                "A key is passed through a hash function to produce a value associated with a storage location or bucket. When multiple keys map to the same location, a collision occurs and the implementation must resolve it. Hash tables may use techniques such as chaining or open addressing. As the table fills, implementations may resize and rehash entries to maintain efficient performance.",

              syntaxStructure:
                "In JavaScript, `Map` provides key-value storage and `Set` provides unique-value storage. A Map can use different value types as keys, while Set provides operations such as add, has, and delete. Developers should understand that language-level Map and Set implementations hide the underlying hashing details but do not remove the need to understand complexity and trade-offs.",

              syntaxExplanation:
                "A Map associates each key with one value. Calling `set` inserts or updates a key, `get` retrieves it, `has` checks existence, and `delete` removes it. A Set stores unique values. Calling `add` inserts a value, `has` checks membership, and `delete` removes it. The behavior for duplicate keys and duplicate set values should be understood before using these structures.",

              examples:
                "user lookup by ID, frequency counting, duplicate detection, caching, grouping records, membership checks, anagram detection, two-sum solutions, graph visited sets, and fast feature or permission lookup",

              whenWhere:
                "Use hash structures when fast key-based lookup or membership checking is more important than preserving a sorted order. They are especially useful when repeated searches would otherwise create O(n) scans. Always consider memory usage, key behavior, collision behavior, and whether ordered access is required.",

              commonMistakes:
                "Common mistakes include assuming hash operations are always O(1), ignoring collisions and worst-case behavior, using mutable or inappropriate keys, confusing Set with an ordered array, forgetting that duplicate Map keys overwrite previous values, and allowing unbounded caches to consume memory.",

              realWorld:
                "Hash structures are used in application caches, database indexes, authentication and authorization lookups, deduplication systems, frequency analysis, configuration maps, routing tables, session storage, recommendation systems, and many algorithmic solutions.",
            }),
          },

          practicals: createPracticals("hash-tables-and-sets", [
            {
              title: "Create a Map",
              instructions:
                "Create a Map containing users identified by unique IDs and retrieve a user by ID.",
              starterCode:
                `const users = new Map();

// Add users and retrieve one.
`,
              solution:
                `const users = new Map();

users.set("101", {
  name: "Rahul",
});

users.set("102", {
  name: "Asha",
});

console.log(users.get("101"));
`,
              checks: [
                { type: "contains", value: "Map" },
                { type: "contains", value: "get" },
              ],
            },
            {
              title: "Remove Duplicates",
              instructions:
                "Use a Set to remove duplicate values from an array.",
              starterCode:
                `function removeDuplicates(values) {
  // Implement here.
}
`,
              solution:
                `function removeDuplicates(values) {
  return [...new Set(values)];
}
`,
              checks: [
                { type: "contains", value: "Set" },
              ],
            },
            {
              title: "Frequency Counter",
              instructions:
                "Count how many times every value appears in an array using a Map.",
              starterCode:
                `function countFrequency(values) {
  // Implement here.
}
`,
              solution:
                `function countFrequency(values) {
  const counts = new Map();

  for (const value of values) {
    counts.set(value, (counts.get(value) || 0) + 1);
  }

  return counts;
}
`,
              checks: [
                { type: "contains", value: "counts" },
                { type: "contains", value: "Map" },
              ],
            },
            {
              title: "Two Sum Using a Hash Map",
              instructions:
                "Find two array values whose sum equals a target using a Map rather than nested loops.",
              starterCode:
                `function twoSum(values, target) {
  // Implement here.
}
`,
              solution:
                `function twoSum(values, target) {
  const seen = new Map();

  for (let i = 0; i < values.length; i += 1) {
    const complement = target - values[i];

    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }

    seen.set(values[i], i);
  }

  return [];
}
`,
              checks: [
                { type: "contains", value: "complement" },
                { type: "contains", value: "seen.has" },
              ],
            },
            {
              title: "Build a Simple Cache",
              instructions:
                "Implement memoization using a Map so repeated calculations can reuse previously computed results.",
              starterCode:
                `const cache = new Map();

function calculate(value) {
  // Implement caching.
}
`,
              solution:
                `const cache = new Map();

function calculate(value) {
  if (cache.has(value)) {
    return cache.get(value);
  }

  const result = value * value;
  cache.set(value, result);

  return result;
}
`,
              checks: [
                { type: "contains", value: "cache.has" },
                { type: "contains", value: "cache.set" },
              ],
            },
            {
              title: "Group Records by Key",
              instructions:
                "Group records by a property such as department while keeping each group in a collection.",
              starterCode:
                `function groupBy(records, key) {
  // Implement here.
}
`,
              solution:
                `function groupBy(records, key) {
  const groups = new Map();

  for (const record of records) {
    const value = record[key];

    if (!groups.has(value)) {
      groups.set(value, []);
    }

    groups.get(value).push(record);
  }

  return groups;
}
`,
              checks: [
                { type: "contains", value: "groups" },
                { type: "contains", value: "Map" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What is hashing?",
              answer:
                "A process that transforms a key into a value used to locate stored information.",
            },
            {
              question: "What is a collision?",
              answer:
                "A situation where multiple keys map to the same hash location.",
            },
            {
              question: "What is a Set useful for?",
              answer:
                "Storing unique values and performing membership checks.",
            },
            {
              question: "What is a Map useful for?",
              answer:
                "Associating keys with values for efficient lookup.",
            },
            {
              question: "Why can hash lookup be fast?",
              answer:
                "Hashing can map keys directly toward their storage location.",
            },
            {
              question: "What is a common hash-based problem pattern?",
              answer:
                "Frequency counting, duplicate detection, two-sum, caching, and membership checking.",
            },
          ]),
        },
      ],
    },
    {
      id: "intermediate",
      name: "Intermediate",
      description:
        "Apply tree, heap, priority queue, and graph concepts to realistic programming problems and understand how non-linear data structures are used in software systems.",
  
      topics: [
        {
          id: "trees-and-binary-search-trees",
          title: "Trees & Binary Search Trees",
          description:
            "Learn hierarchical data structures, tree terminology, traversal, binary search trees, insertion, searching, deletion, recursion, balancing concepts, and tree-based problem solving.",

          subtopics: [
            "Tree fundamentals",
            "Nodes and edges",
            "Root node",
            "Parent and child nodes",
            "Leaf nodes",
            "Internal nodes",
            "Tree height",
            "Tree depth",
            "Tree level",
            "Tree degree",
            "Subtrees",
            "Binary trees",
            "Full binary trees",
            "Complete binary trees",
            "Perfect binary trees",
            "Balanced trees",
            "Degenerate trees",
            "Binary search trees",
            "BST ordering property",
            "BST insertion",
            "BST searching",
            "BST deletion",
            "Finding minimum",
            "Finding maximum",
            "Tree traversal",
            "Preorder traversal",
            "Inorder traversal",
            "Postorder traversal",
            "Level-order traversal",
            "Breadth-first traversal",
            "Depth-first traversal",
            "Recursive tree processing",
            "Iterative tree processing",
            "Tree height calculation",
            "Tree node counting",
            "Leaf counting",
            "Searching hierarchical data",
            "Expression trees",
            "File-system trees",
            "Category hierarchies",
            "BST complexity",
            "Unbalanced BST performance",
            "Balanced tree concept",
            "AVL tree introduction",
            "Red-black tree introduction",
            "Tree edge cases",
            "Empty trees",
            "Single-node trees",
            "Duplicate values",
            "Large trees",
            "Tree problem-solving patterns",
          ],

          lesson: {
            sections: lessonSections({
              topic: "Trees & Binary Search Trees",

              explanation:
                "A tree is a non-linear data structure used to represent hierarchical relationships. It consists of nodes connected by edges, beginning from a root node. Binary trees allow each node to have at most two children, while binary search trees add an ordering rule that allows values smaller than a node to be placed on one side and larger values on the other. Understanding trees requires learning both their structure and the algorithms used to traverse and modify them.",

              whyUsed:
                "Trees are useful whenever information naturally forms a hierarchy. File systems, product categories, organizational structures, HTML documents, expression evaluation, search indexes, and decision systems can all be represented using trees. Binary search trees can provide efficient searching when their structure remains appropriately balanced.",

              howWorks:
                "A tree begins with a root and expands through child nodes. Algorithms can visit nodes using preorder, inorder, postorder, or level-order traversal. In a binary search tree, comparisons determine whether an operation should continue through the left or right subtree. The efficiency of these operations depends heavily on the shape and balance of the tree.",

              syntaxStructure:
                "In JavaScript, trees are commonly implemented using classes or objects representing nodes. A binary tree node normally contains a value, a left reference, and a right reference. A tree can then be created by connecting these nodes. Recursive functions are commonly used because each subtree is itself a smaller tree.",

              syntaxExplanation:
                "The left and right references point to child nodes or null when a child does not exist. During traversal, a function first checks whether the current node exists. It then processes the node and recursively or iteratively visits its children according to the selected traversal order. BST operations compare the target value with the current node before choosing a subtree.",

              examples:
                "creating tree nodes, traversing a tree, searching a BST, inserting values, finding minimum and maximum values, calculating tree height, counting nodes, finding leaves, representing file systems, and representing product categories",

              whenWhere:
                "Use trees when data has hierarchical relationships or when ordered search structures are useful. Use BSTs when the data needs ordered lookup and updates and the expected tree shape can remain reasonably balanced. For guaranteed production performance, specialized balanced tree structures may be preferred.",

              commonMistakes:
                "Common mistakes include forgetting the empty-node condition, losing child references, reversing left and right traversal logic, assuming every BST is balanced, mishandling duplicate values, creating infinite recursion, and using recursive solutions without considering stack depth for very large trees.",

              realWorld:
                "Trees are used in file systems, database indexes, compilers, document structures, browser DOM trees, organizational hierarchies, autocomplete systems, search systems, and many applications where parent-child relationships or ordered structures must be represented.",
            }),
          },

          practicals: createPracticals("trees-and-binary-search-trees", [
            {
              title: "Create a Tree Node",
              instructions:
                "Create a binary tree node containing a value and references to its left and right child nodes.",
              starterCode:
                `class TreeNode {
  // Implement the constructor.
}
`,
              solution:
                `class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}
`,
              checks: [
                { type: "contains", value: "TreeNode" },
                { type: "contains", value: "left" },
                { type: "contains", value: "right" },
              ],
            },

            {
              title: "Inorder Traversal",
              instructions:
                "Implement recursive inorder traversal using left-root-right order.",
              starterCode:
                `function inorder(node) {
  // Implement here.
}
`,
              solution:
                `function inorder(node) {
  if (!node) return;

  inorder(node.left);
  console.log(node.value);
  inorder(node.right);
}
`,
              checks: [
                { type: "contains", value: "inorder" },
                { type: "contains", value: "node.left" },
                { type: "contains", value: "node.right" },
              ],
            },

            {
              title: "Preorder and Postorder Traversal",
              instructions:
                "Implement preorder and postorder traversal functions.",
              starterCode:
                `function preorder(node) {
  // Implement here.
}

function postorder(node) {
  // Implement here.
}
`,
              solution:
                `function preorder(node) {
  if (!node) return;

  console.log(node.value);
  preorder(node.left);
  preorder(node.right);
}

function postorder(node) {
  if (!node) return;

  postorder(node.left);
  postorder(node.right);
  console.log(node.value);
}
`,
              checks: [
                { type: "contains", value: "preorder" },
                { type: "contains", value: "postorder" },
              ],
            },

            {
              title: "Insert into a BST",
              instructions:
                "Implement insertion into a binary search tree while preserving the BST ordering property.",
              starterCode:
                `function insert(root, value) {
  // Implement here.
}
`,
              solution:
                `function insert(root, value) {
  if (!root) {
    return new TreeNode(value);
  }

  if (value < root.value) {
    root.left = insert(root.left, value);
  } else {
    root.right = insert(root.right, value);
  }

  return root;
}
`,
              checks: [
                { type: "contains", value: "TreeNode" },
                { type: "root.left" },
                { type: "root.right" },
              ],
            },

            {
              title: "Search a BST",
              instructions:
                "Implement a search operation that uses the ordering property of a binary search tree.",
              starterCode:
                `function search(root, target) {
  // Implement here.
}
`,
              solution:
                `function search(root, target) {
  if (!root) {
    return false;
  }

  if (root.value === target) {
    return true;
  }

  if (target < root.value) {
    return search(root.left, target);
  }

  return search(root.right, target);
}
`,
              checks: [
                { type: "contains", value: "search" },
                { type: "contains", value: "target < root.value" },
              ],
            },

            {
              title: "Calculate Tree Height",
              instructions:
                "Calculate the height of a binary tree recursively.",
              starterCode:
                `function height(node) {
  // Implement here.
}
`,
              solution:
                `function height(node) {
  if (!node) {
    return 0;
  }

  const leftHeight = height(node.left);
  const rightHeight = height(node.right);

  return 1 + Math.max(leftHeight, rightHeight);
}
`,
              checks: [
                { type: "contains", value: "Math.max" },
                { type: "contains", value: "leftHeight" },
                { type: "contains", value: "rightHeight" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What is a tree?",
              answer:
                "A non-linear data structure made of connected nodes representing hierarchy.",
            },
            {
              question: "What is the root?",
              answer:
                "The topmost node from which the tree hierarchy begins.",
            },
            {
              question: "What is a leaf node?",
              answer:
                "A node that has no children.",
            },
            {
              question: "What is a binary tree?",
              answer:
                "A tree where each node has at most two children.",
            },
            {
              question: "What property defines a BST?",
              answer:
                "Values are ordered relative to each node's left and right subtrees.",
            },
            {
              question: "Why is inorder traversal useful in a BST?",
              answer:
                "It visits valid BST values in sorted order.",
            },
          ]),
        },

        {
          id: "heaps-priority-queues-graphs",
          title: "Heaps, Priority Queues & Graphs",
          description:
            "Learn heaps, priority queues, graph representations, graph traversal, connectivity, dependencies, and relationship-based problem solving.",

          subtopics: [
            "Heap fundamentals",
            "Min heap",
            "Max heap",
            "Heap property",
            "Complete binary tree representation",
            "Heap insertion",
            "Heap deletion",
            "Heapify",
            "Building a heap",
            "Heap complexity",
            "Priority queues",
            "Priority-based processing",
            "Array-based priority queues",
            "Heap-based priority queues",
            "Graph fundamentals",
            "Vertices",
            "Edges",
            "Directed graphs",
            "Undirected graphs",
            "Weighted graphs",
            "Unweighted graphs",
            "Connected graphs",
            "Disconnected graphs",
            "Cycles",
            "Graph representation",
            "Adjacency lists",
            "Adjacency matrices",
            "Edge lists",
            "Graph traversal",
            "Breadth-first search",
            "Depth-first search",
            "Visited sets",
            "Graph connectivity",
            "Shortest-path introduction",
            "Dependency graphs",
            "Task dependencies",
            "Social networks",
            "Network relationships",
            "Route modeling",
            "Graph complexity",
            "BFS complexity",
            "DFS complexity",
            "Heap applications",
            "Scheduling",
            "Top-priority processing",
            "Graph edge cases",
            "Disconnected nodes",
            "Duplicate edges",
            "Cycles",
            "Large graphs",
            "Graph problem-solving patterns",
          ],

          lesson: {
            sections: lessonSections({
              topic: "Heaps, Priority Queues & Graphs",

              explanation:
                "Heaps and graphs are important non-linear data structures used for different classes of problems. A heap maintains a priority relationship between elements and can efficiently support priority-based operations. A graph represents entities and relationships using vertices and edges and can model networks, dependencies, routes, and connections.",

              whyUsed:
                "Heaps are useful when an application repeatedly needs the smallest, largest, or highest-priority item. Graphs are useful when relationships between entities matter more than simple ordering. Together, these structures support scheduling, routing, dependency management, networking, recommendation systems, and many optimization problems.",

              howWorks:
                "A heap is usually represented as a complete binary tree stored efficiently in an array. A min-heap keeps the smallest value near the root, while a max-heap keeps the largest. Graphs can be represented using adjacency lists, adjacency matrices, or edge lists. BFS explores graph nodes level by level, while DFS explores deeply before backtracking.",

              syntaxStructure:
                "In JavaScript, heaps and graphs can be implemented using arrays, objects, Maps, Sets, and custom classes. A graph adjacency list can use an object or Map where each vertex maps to its neighboring vertices. BFS commonly uses a queue and DFS commonly uses recursion or an explicit stack.",

              syntaxExplanation:
                "For a heap, array indexes can represent parent-child relationships. For a graph, each vertex stores its neighboring vertices or edges. During traversal, a visited Set prevents repeatedly processing the same vertex. The exact implementation should be selected according to graph size, density, operation requirements, and memory constraints.",

              examples:
                "task scheduling, priority queues, CPU scheduling, network traversal, route modeling, dependency graphs, social connections, recommendation relationships, BFS shortest-path exploration, and DFS dependency exploration",

              whenWhere:
                "Use heaps when repeatedly selecting the highest or lowest priority item. Use graphs whenever entities have relationships such as connections, dependencies, routes, or interactions. Select BFS or DFS according to the problem requirements and graph structure.",

              commonMistakes:
                "Common mistakes include confusing min-heaps with max-heaps, violating the heap property, forgetting visited tracking in graph traversal, assuming graphs are always connected, mishandling cycles, using an inefficient graph representation, and accidentally processing the same vertex repeatedly.",

              realWorld:
                "Heaps are used in scheduling, priority queues, resource allocation, and streaming algorithms. Graphs are used in maps, networks, social platforms, dependency systems, recommendation engines, build systems, routing, and relationship-based applications.",
            }),
          },

          practicals: createPracticals("heaps-priority-queues-graphs", [
            {
              title: "Build a Simple Priority Queue",
              instructions:
                "Create a simple priority queue that processes the item with the highest priority first.",
              starterCode:
                `const queue = [];

// Add priority-based processing.
`,
              solution:
                `const queue = [];

queue.push({
  task: "Normal",
  priority: 2,
});

queue.push({
  task: "Urgent",
  priority: 1,
});

queue.sort((a, b) => a.priority - b.priority);

console.log(queue.shift());
`,
              checks: [
                { type: "contains", value: "priority" },
                { type: "contains", value: "sort" },
              ],
            },

            {
              title: "Represent a Graph",
              instructions:
                "Represent an undirected graph using an adjacency list.",
              starterCode:
                `const graph = {};

// Add vertices and edges.
`,
              solution:
                `const graph = {
  A: ["B", "C"],
  B: ["A", "D"],
  C: ["A"],
  D: ["B"],
};

console.log(graph);
`,
              checks: [
                { type: "contains", value: "graph" },
                { type: "contains", value: "A:" },
              ],
            },

            {
              title: "Breadth-First Search",
              instructions:
                "Implement BFS using a queue and a visited Set.",
              starterCode:
                `function bfs(graph, start) {
  // Implement here.
}
`,
              solution:
                `function bfs(graph, start) {
  const queue = [start];
  const visited = new Set([start]);

  while (queue.length > 0) {
    const node = queue.shift();

    console.log(node);

    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
}
`,
              checks: [
                { type: "contains", value: "visited" },
                { type: "contains", value: "queue" },
              ],
            },

            {
              title: "Depth-First Search",
              instructions:
                "Implement DFS recursively and prevent repeated visits.",
              starterCode:
                `function dfs(graph, node, visited = new Set()) {
  // Implement here.
}
`,
              solution:
                `function dfs(graph, node, visited = new Set()) {
  if (visited.has(node)) {
    return;
  }

  visited.add(node);

  console.log(node);

  for (const neighbor of graph[node]) {
    dfs(graph, neighbor, visited);
  }
}
`,
              checks: [
                { type: "contains", value: "visited" },
                { type: "contains", value: "dfs" },
              ],
            },

            {
              title: "Build a Dependency Graph",
              instructions:
                "Represent software dependencies using a directed graph.",
              starterCode:
                `const dependencies = {};

// Add dependencies here.
`,
              solution:
                `const dependencies = {
  build: ["compile"],
  test: ["build"],
  deploy: ["test"],
};

console.log(dependencies);
`,
              checks: [
                { type: "contains", value: "dependencies" },
                { type: "contains", value: "deploy" },
              ],
            },

            {
              title: "Compare BFS and DFS",
              instructions:
                "Explain the difference between BFS and DFS and identify the main data structure associated with each approach.",
              starterCode:
                `// Compare BFS and DFS here.
`,
              solution:
                `// BFS explores level by level and commonly uses a queue.
// DFS explores deeply and commonly uses recursion or a stack.
// BFS is useful for shortest paths in unweighted graphs.
// DFS is useful for exploration, connectivity, and dependency traversal.
`,
              checks: [
                { type: "contains", value: "BFS" },
                { type: "contains", value: "DFS" },
                { type: "contains", value: "queue" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What is a heap?",
              answer:
                "A tree-based structure that maintains a priority relationship between elements.",
            },
            {
              question: "What is a priority queue?",
              answer:
                "A structure where elements are processed according to priority.",
            },
            {
              question: "What is a graph?",
              answer:
                "A collection of vertices connected by edges.",
            },
            {
              question: "What does BFS commonly use?",
              answer:
                "A queue and a visited set.",
            },
            {
              question: "What does DFS commonly use?",
              answer:
                "Recursion or a stack and a visited set.",
            },
            {
              question: "Where are graphs useful?",
              answer:
                "Networks, routes, dependencies, relationships, and connected systems.",
            },
          ]),
        },
      ],
    },

    {
      id: "advanced",
      name: "Advanced",
      description:
        "Apply algorithm design, searching, sorting, complexity analysis, optimization, and problem-solving techniques to more challenging software-development problems.",

      topics: [
        {
          id: "algorithms-searching-sorting-complexity",
          title: "Algorithms, Searching, Sorting & Complexity",
          description:
            "Understand algorithm design, searching, sorting, complexity analysis, optimization, trade-offs, and selecting suitable algorithms for real constraints.",

          subtopics: [
            "Algorithm fundamentals",
            "Problem definition",
            "Input and output analysis",
            "Algorithm steps",
            "Pseudocode",
            "Flowcharts",
            "Brute-force approaches",
            "Optimization",
            "Correctness",
            "Edge cases",
            "Linear search",
            "Binary search",
            "Search constraints",
            "Sorting fundamentals",
            "Bubble sort",
            "Selection sort",
            "Insertion sort",
            "Merge sort",
            "Quick sort",
            "Stable sorting",
            "In-place sorting",
            "Recursive algorithms",
            "Divide and conquer",
            "Greedy algorithms introduction",
            "Dynamic programming introduction",
            "Time complexity",
            "Space complexity",
            "Big O notation",
            "Big Omega",
            "Big Theta",
            "Best-case complexity",
            "Average-case complexity",
            "Worst-case complexity",
            "Constant complexity",
            "Logarithmic complexity",
            "Linear complexity",
            "Linearithmic complexity",
            "Quadratic complexity",
            "Exponential complexity",
            "Amortized analysis",
            "Memory trade-offs",
            "Algorithm selection",
            "Constraint analysis",
            "Performance optimization",
            "Benchmarking",
            "Scalability",
            "Algorithm correctness",
            "Testing algorithms",
            "Complexity trade-offs",
            "Interview problem solving",
          ],

          lesson: {
            sections: lessonSections({
              topic: "Algorithms, Searching, Sorting & Complexity",

              explanation:
                "An algorithm is a defined sequence of steps for transforming input into a required result. Good algorithm design requires more than producing a correct answer. Developers must also consider execution time, memory usage, input constraints, maintainability, correctness, edge cases, and how the solution behaves when the input becomes much larger.",

              whyUsed:
                "Algorithms determine how software processes information. Searching helps locate data, sorting organizes data, and complexity analysis helps developers predict whether a solution will remain practical as the amount of data grows. Efficient algorithms can significantly improve application responsiveness and infrastructure requirements.",

              howWorks:
                "Algorithm design begins by understanding the problem and its constraints. The developer identifies possible approaches, implements one, proves or tests its correctness, analyzes time and space complexity, and then optimizes when necessary. Common approaches include brute force, divide and conquer, greedy techniques, recursion, dynamic programming, and data-structure-based optimization.",

              syntaxStructure:
                "Algorithms are language-independent ideas implemented using programming constructs such as loops, functions, recursion, conditionals, arrays, maps, sets, trees, and graphs. Searching and sorting algorithms have defined steps and assumptions. Complexity is normally expressed using mathematical notation such as O(n), O(log n), O(n log n), and O(n²).",

              syntaxExplanation:
                "When analyzing an algorithm, identify the main operations and determine how many times they execute relative to the input size. Nested loops often multiply complexity, sequential loops generally add complexity, and recursion requires analysis of both the recursive calls and additional memory. Space complexity includes significant additional memory used by the algorithm.",

              examples:
                "linear search, binary search, bubble sort, insertion sort, merge sort, quicksort, duplicate detection, frequency counting, two-pointer solutions, sliding-window algorithms, recursive tree traversal, and graph traversal",

              whenWhere:
                "Use algorithmic analysis whenever performance matters, especially for large collections, APIs, databases, data processing, real-time applications, and technical problem solving. Always consider the actual input constraints rather than optimizing blindly.",

              commonMistakes:
                "Common mistakes include optimizing before understanding the problem, confusing average and worst-case complexity, forgetting space usage, applying binary search to unsorted data, using nested loops unnecessarily, ignoring edge cases, and selecting an algorithm based only on theoretical speed without considering maintainability and constraints.",

              realWorld:
                "Algorithm selection affects search engines, recommendation systems, databases, APIs, scheduling systems, analytics pipelines, networking, data processing, and almost every production software system. Engineers use complexity analysis to predict scaling behavior and identify performance bottlenecks.",
            }),
          },

          practicals: createPracticals(
            "algorithms-searching-sorting-complexity",
            [
              {
                title: "Implement Linear Search",
                instructions:
                  "Search an array sequentially and return the index of the target value.",
                starterCode:
                  `function linearSearch(values, target) {
  // Implement here.
}
`,
                solution:
                  `function linearSearch(values, target) {
  for (let i = 0; i < values.length; i += 1) {
    if (values[i] === target) {
      return i;
    }
  }

  return -1;
}
`,
                checks: [
                  { type: "contains", value: "return -1" },
                  { type: "values.length" },
                ],
              },

              {
                title: "Implement Binary Search",
                instructions:
                  "Implement binary search for a sorted array.",
                starterCode:
                  `function binarySearch(values, target) {
  // Implement here.
}
`,
                solution:
                  `function binarySearch(values, target) {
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
}
`,
                checks: [
                  { type: "contains", value: "middle" },
                  { type: "contains", value: "left" },
                  { type: "contains", value: "right" },
                ],
              },

              {
                title: "Implement Bubble Sort",
                instructions:
                  "Implement bubble sort and return a sorted copy of the input.",
                starterCode:
                  `function bubbleSort(values) {
  // Implement here.
}
`,
                solution:
                  `function bubbleSort(values) {
  const result = [...values];

  for (let i = 0; i < result.length; i += 1) {
    for (let j = 0; j < result.length - i - 1; j += 1) {
      if (result[j] > result[j + 1]) {
        [result[j], result[j + 1]] = [
          result[j + 1],
          result[j],
        ];
      }
    }
  }

  return result;
}
`,
                checks: [
                  { type: "contains", value: "bubbleSort" },
                  { type: "contains", value: "result" },
                ],
              },

              {
                title: "Analyze Complexity",
                instructions:
                  "Write the approximate time complexity of common searching and sorting algorithms.",
                starterCode:
                  `// Add complexity analysis here.
`,
                solution:
                  `// Linear Search: O(n)
// Binary Search: O(log n)
// Bubble Sort: O(n^2)
// Merge Sort: O(n log n)
// Quick Sort: O(n log n) average case
`,
                checks: [
                  { type: "contains", value: "O(n)" },
                  { type: "contains", value: "O(log n)" },
                  { type: "contains", value: "O(n^2)" },
                ],
              },

              {
                title: "Optimize a Search",
                instructions:
                  "Explain how a linear search can be replaced by binary search when the data is sorted.",
                starterCode:
                  `// Optimize this search approach.
`,
                solution:
                  `// Linear search can take O(n).
// Binary search can take O(log n).
// Binary search requires sorted data.
`,
                checks: [
                  { type: "contains", value: "binary" },
                  { type: "contains", value: "O(log n)" },
                ],
              },

              {
                title: "Select Algorithms Using Constraints",
                instructions:
                  "Choose suitable algorithms for different scenarios and justify the choices using input size and requirements.",
                starterCode:
                  `// Scenario 1:
// Scenario 2:
// Scenario 3:
// Scenario 4:
`,
                solution:
                  `// Small unsorted collection -> Linear Search
// Large sorted collection -> Binary Search
// General sorting -> Select based on constraints
// Priority-based processing -> Heap / Priority Queue
`,
                checks: [
                  { type: "contains", value: "Binary Search" },
                  { type: "contains", value: "Priority Queue" },
                ],
              },
            ]
          ),

          quickChecks: createQuickChecks([
            {
              question: "What is an algorithm?",
              answer:
                "A defined sequence of steps for solving a problem.",
            },
            {
              question: "What is linear search complexity?",
              answer:
                "O(n) in the worst case.",
            },
            {
              question: "When can binary search be used?",
              answer:
                "When the data is ordered according to the search requirement.",
            },
            {
              question: "What does O(n) describe?",
              answer:
                "Work that grows approximately in proportion to input size.",
            },
            {
              question: "Why analyze complexity?",
              answer:
                "To understand how a solution scales as input size increases.",
            },
            {
              question: "Should theoretical speed be the only decision?",
              answer:
                "No. Correctness, memory, constraints, simplicity, and maintainability also matter.",
            },
          ]),
              
    },

    {
      id: "industry-practical",
      name: "Industry / Practical",
      description:
        "Apply data structures and algorithms to realistic software-development problems and make professional engineering decisions.",

      topics: [
        {
          id: "dsa-real-world-projects",
          title: "Data Structures & Algorithms in Real Projects",
          description:
            "Apply data structures, algorithms, complexity analysis, optimization, testing, edge-case handling, and technical decision-making to realistic software projects.",

          subtopics: [
            "Production data processing",
            "User lookup systems",
            "Search features",
            "Caching",
            "Memoization",
            "Task queues",
            "Priority processing",
            "Dependency graphs",
            "Relationship modeling",
            "Duplicate detection",
            "Frequency analysis",
            "Pagination",
            "Filtering",
            "Sorting",
            "Ranking",
            "Data transformation",
            "Performance requirements",
            "Scalability",
            "Memory constraints",
            "Latency requirements",
            "Algorithm selection",
            "Data structure selection",
            "API performance",
            "Database interaction",
            "Caching strategies",
            "Cache trade-offs",
            "Batch processing",
            "Background processing",
            "Testing algorithms",
            "Edge-case testing",
            "Large-input testing",
            "Performance measurement",
            "Benchmarking",
            "Profiling",
            "Complexity review",
            "Code review",
            "Maintainability",
            "Production reliability",
            "Failure handling",
            "Monitoring performance",
            "Optimization decisions",
            "Technical trade-offs",
            "Documentation",
            "Problem-solving workflow",
            "Interview-style problems",
            "Project-based DSA",
            "Real-world architecture",
            "Production constraints",
            "Engineering judgment",
          ],

          lesson: {
            sections: lessonSections({
              topic: "Data Structures & Algorithms in Real Projects",

              explanation:
                "In professional software development, data structures and algorithms are not isolated academic topics. They are used inside APIs, services, databases, search systems, background jobs, caches, user interfaces, data-processing pipelines, and infrastructure. Engineers must select practical solutions that satisfy functional requirements while remaining efficient, understandable, testable, and maintainable.",

              whyUsed:
                "Production applications often process much larger amounts of data than beginner exercises. A solution that works for ten records may become too slow for millions of records. Appropriate data structures and algorithms help reduce unnecessary work, control memory usage, improve response times, and allow applications to scale more predictably.",

              howWorks:
                "A real-world DSA decision begins with requirements and constraints. The developer identifies the operations required, estimates input size and growth, selects appropriate structures and algorithms, implements the solution, tests normal and edge cases, measures performance, and improves the design if necessary. The final choice is based on practical trade-offs rather than complexity alone.",

              syntaxStructure:
                "Production DSA implementations are usually integrated into classes, services, controllers, utility functions, APIs, database layers, caches, and background workers. The structure should be separated into understandable components with clear responsibilities, meaningful names, validation, tests, logging where appropriate, and documentation for important technical decisions.",

              syntaxExplanation:
                "When implementing DSA in a project, identify the main data flow first. Determine where data enters, how it is stored, which operations occur repeatedly, and where the result is consumed. Then select structures that make those operations efficient without creating unnecessary complexity. Measure important operations rather than relying only on assumptions.",

              examples:
                "Map-based user lookup, Set-based duplicate detection, queue-based task processing, heap-based priority processing, graph-based dependency management, cache-based repeated calculations, frequency maps for analytics, and efficient search or filtering functions",

              whenWhere:
                "Use these techniques whenever a project handles collections, repeated searches, relationships, task processing, caching, ranking, filtering, or large datasets. The correct approach depends on the application's actual workload and performance requirements.",

              commonMistakes:
                "Common mistakes include choosing complex structures without need, optimizing code without measurements, ignoring large inputs, failing to test edge cases, creating memory-heavy caches, selecting an algorithm without understanding its assumptions, and prioritizing theoretical performance over readability and maintainability.",

              realWorld:
                "Professional engineers use DSA knowledge when designing APIs, search features, recommendation systems, caching layers, background processing, data pipelines, dependency systems, databases, and performance-sensitive services. Strong DSA skills also help developers reason through technical interviews and explain engineering decisions during code reviews.",
            }),
          },

          practicals: createPracticals("dsa-real-world-projects", [
            {
              title: "Build a User Search Module",
              instructions:
                "Create a simple user lookup system using an appropriate key-based data structure.",
              starterCode:
                `const users = [];

// Design the user search implementation.
`,
              solution:
                `const users = new Map();

users.set("101", {
  name: "Rahul",
});

users.set("102", {
  name: "Asha",
});

function findUser(id) {
  return users.get(id);
}

console.log(findUser("101"));
`,
              checks: [
                { type: "contains", value: "Map" },
                { type: "contains", value: "findUser" },
              ],
            },

            {
              title: "Build a Task Processing Queue",
              instructions:
                "Create a simple task-processing system that processes tasks in queue order.",
              starterCode:
                `const tasks = [];

// Build the task processor.
`,
              solution:
                `const tasks = [
  "build",
  "test",
  "deploy",
];

function processTasks() {
  while (tasks.length > 0) {
    const task = tasks.shift();

    console.log("Processing:", task);
  }
}

processTasks();
`,
              checks: [
                { type: "contains", value: "processTasks" },
                { type: "contains", value: "shift" },
              ],
            },

            {
              title: "Implement Application Caching",
              instructions:
                "Use a Map to cache the result of an expensive calculation.",
              starterCode:
                `const cache = new Map();

function expensiveOperation(input) {
  // Implement caching.
}
`,
              solution:
                `const cache = new Map();

function expensiveOperation(input) {
  if (cache.has(input)) {
    return cache.get(input);
  }

  const result = input * input;

  cache.set(input, result);

  return result;
}

console.log(expensiveOperation(10));
console.log(expensiveOperation(10));
`,
              checks: [
                { type: "contains", value: "cache.has" },
                { type: "contains", value: "cache.set" },
              ],
            },

            {
              title: "Traverse Software Dependencies",
              instructions:
                "Represent software dependencies as a graph and recursively traverse dependencies without repeatedly processing the same node.",
              starterCode:
                `const dependencies = {};

// Add dependency traversal.
`,
              solution:
                `const dependencies = {
  app: ["api", "database"],
  api: ["database"],
  database: [],
};

function visit(node, visited = new Set()) {
  if (visited.has(node)) {
    return;
  }

  visited.add(node);

  for (const dependency of dependencies[node]) {
    visit(dependency, visited);
  }
}

visit("app");
`,
              checks: [
                { type: "contains", value: "visited" },
                { type: "contains", value: "dependencies" },
              ],
            },

            {
              title: "Detect a Duplicate Efficiently",
              instructions:
                "Use a Set to detect the first duplicate value in an array efficiently.",
              starterCode:
                `function findDuplicate(values) {
  // Implement here.
}
`,
              solution:
                `function findDuplicate(values) {
  const seen = new Set();

  for (const value of values) {
    if (seen.has(value)) {
      return value;
    }

    seen.add(value);
  }

  return null;
}
`,
              checks: [
                { type: "contains", value: "Set" },
                { type: "contains", value: "seen.has" },
              ],
            },

            {
              title: "Complete a DSA Project Review",
              instructions:
                "Write a technical review describing the selected structures, algorithms, complexity, edge cases, testing, performance, and optimization decisions.",
              starterCode:
                `// Project review:
// Requirements:
// Data structures:
// Algorithms:
// Time complexity:
// Space complexity:
// Edge cases:
// Testing:
// Performance:
// Optimization:
`,
              solution:
                `// Project review:
// Requirements: Define expected behavior.
// Data structures: Explain why each structure was selected.
// Algorithms: Explain the main processing approach.
// Time complexity: Explain runtime growth.
// Space complexity: Explain additional memory usage.
// Edge cases: Empty, invalid, duplicate, and large inputs.
// Testing: Normal, boundary, and failure cases.
// Performance: Identify important operations.
// Optimization: Explain measurable improvements.
`,
              checks: [
                { type: "contains", value: "Time complexity" },
                { type: "contains", value: "Space complexity" },
                { type: "contains", value: "Testing" },
              ],
            },
          ]),

          quickChecks: createQuickChecks([
            {
              question: "What should guide DSA choices in production?",
              answer:
                "Requirements, scale, performance, memory, reliability, and maintainability.",
            },
            {
              question: "Why are edge cases important?",
              answer:
                "They reveal failures that normal inputs may not expose.",
            },
            {
              question: "Why measure complexity?",
              answer:
                "It helps predict how solutions behave as data grows.",
            },
            {
              question: "What should a DSA project review include?",
              answer:
                "Structure choice, algorithms, complexity, edge cases, testing, and optimization.",
            },
            {
              question: "Can a simple solution be better?",
              answer:
                "Yes, when it satisfies requirements with acceptable performance and maintainability.",
            },
            {
              question: "How should DSA skills be demonstrated?",
              answer:
                "By solving realistic problems and explaining implementation decisions clearly.",
            },
          ]),
        },
      ],
    },
  ],
}

export default dataStructuresAlgorithms;

    
