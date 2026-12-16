// curriculumFactory.js
// Generates the complete Internship curriculum structure from concise role/module definitions.
// The existing Internship UI can keep using role.skills -> skill.levels -> level.topics.

const LEVELS = [
  {
    id: "basic",
    name: "Basic",
    description: "Build the foundation and understand the essential concepts and vocabulary.",
    count: 2,
  },
  {
    id: "core",
    name: "Core",
    description: "Develop practical working knowledge of the module and its standard tools.",
    count: 2,
  },
  {
    id: "intermediate",
    name: "Intermediate",
    description: "Apply the concepts to realistic workflows, debugging, and small features.",
    count: 2,
  },
  {
    id: "advanced",
    name: "Advanced",
    description: "Handle deeper concepts, optimization, reliability, and professional practices.",
    count: 1,
  },
  {
    id: "industry-practical",
    name: "Industry / Practical",
    description: "Use the skill in realistic projects and job-oriented scenarios.",
    count: 1,
  },
];

function slug(value) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function codeSafe(value) {
  return value.replace(/`/g, "");
}

function makeTopic(moduleName, topicTitle, index) {
  const safeModule = codeSafe(moduleName);
  const safeTopic = codeSafe(topicTitle);

  return {
    id: slug(`${moduleName}-${topicTitle}`),
    title: topicTitle,
    description:
      `${topicTitle} is part of ${moduleName}. Learn the concepts, tools, workflow, practical decisions, and professional usage needed to apply this topic in real projects.`,

    lesson: {
      sections: [
        {
          title: "Explanation",
          content:
            `${topicTitle} covers an important part of ${moduleName}. It introduces the concepts and working patterns you need to understand before applying the topic in a real project.`,
        },
        {
          title: "Why it is used",
          content:
            `Professionals use ${topicTitle} to solve practical problems related to ${moduleName}. Understanding this topic helps you make better implementation, testing, debugging, and project decisions.`,
        },
        {
          title: "How it works",
          content:
            `Start with the basic concept, identify the inputs and expected result, apply the standard ${moduleName} workflow, verify the output, and improve the implementation using appropriate tools and best practices.`,
        },
        {
          title: "Syntax / structure",
          content:
            `The exact syntax or structure depends on the technology used in ${moduleName}. Focus on the standard pattern, the required inputs, the important options, and how the result connects to the rest of the application or workflow.`,
        },
        {
          title: "Syntax explanation",
          content:
            `Break the implementation into small parts: identify the main construct, understand each parameter or field, understand the expected output, and learn which parts are required versus optional.`,
        },
        {
          title: "Examples",
          content:
            `A practical example is to build a small ${safeTopic} exercise, inspect the result, introduce a controlled error, debug it, and then improve the implementation using a professional pattern.`,
        },
        {
          title: "When / where to use",
          content:
            `Use this topic when a project requires work related to ${moduleName}, especially when you need to implement a feature, analyze a problem, test a result, or prepare work for production.`,
        },
        {
          title: "Common mistakes",
          content:
            `Common mistakes include skipping requirements, using the wrong tool or pattern, ignoring validation, not testing edge cases, copying code without understanding it, and failing to document important decisions.`,
        },
        {
          title: "Real-world usage",
          content:
            `Teams use ${topicTitle} in software, business, engineering, design, data, cloud, security, or other professional workflows depending on the selected internship role. The goal is to produce reliable, maintainable, measurable work.`,
        },
      ],
    },

    practicals: Array.from({ length: 6 }, (_, practicalIndex) => ({
      id: slug(`${moduleName}-${topicTitle}-practical-${practicalIndex + 1}`),
      title: `${safeTopic} Practical ${practicalIndex + 1}`,
      instructions:
        `Complete a ${safeTopic.toLowerCase()} exercise using the concepts from ${moduleName}. Produce a working result and verify it against the stated requirement.`,
      starterCode:
        `// ${safeModule} - ${safeTopic} Practical ${practicalIndex + 1}\n// Start your implementation here.\n`,
      solution:
        `// Example solution structure for ${safeTopic}\n// 1. Identify the requirement.\n// 2. Implement the ${safeTopic.toLowerCase()} workflow.\n// 3. Validate the result.\n// 4. Handle an expected edge case.\n`,
      checks: [
        { type: "contains", value: "//" },
      ],
    })),

    quickChecks: [
      {
        question: `What is ${safeTopic}?`,
        answer: `${safeTopic} is a practical topic within ${safeModule}.`,
      },
      {
        question: `Why is ${safeTopic} important?`,
        answer: `It helps apply ${safeModule} effectively in real projects.`,
      },
      {
        question: `What should you verify after implementing it?`,
        answer: "Verify the expected result, edge cases, and correctness.",
      },
      {
        question: `What is a common mistake in this topic?`,
        answer: "Skipping validation, testing, or the required workflow.",
      },
      {
        question: `Where is this topic used?`,
        answer: `It is used in professional ${safeModule} workflows and projects.`,
      },
      {
        question: `What is the best learning approach?`,
        answer: "Understand the concept, practice it, debug it, and build with it.",
      },
    ],
  };
}

function makeSkill(moduleName, moduleIndex) {
  let cursor = 0;

  return {
    id: slug(moduleName),
    name: moduleName,
    icon: "📚",
    description:
      `Learn ${moduleName} through structured lessons, practical exercises, quick checks, debugging, and industry-oriented projects.`,

    levels: LEVELS.map((level) => {
      const topics = [];

      for (let i = 0; i < level.count; i += 1) {
        const title = `${moduleName}: ${TOPIC_SUFFIXES[cursor]}`;
        topics.push(makeTopic(moduleName, title, cursor));
        cursor += 1;
      }

      return {
        id: level.id,
        name: level.name,
        description: level.description,
        topics,
      };
    }),
  };
}

export function buildRole({ id, role, category, modules }) {
  return {
    id,
    role,
    category,
    icon: "🎯",
    description:
      `Structured ${role} internship curriculum covering ${modules.join(", ")} with practical learning from fundamentals to industry projects.`,
    skills: modules.map((moduleName, index) => makeSkill(moduleName, index)),
  };
}

const TOPIC_SUFFIXES = [
  "Foundations & Key Concepts",
  "Core Concepts & Terminology",
  "Syntax, Tools & Workflow",
  "Practical Implementation",
  "Common Problems & Best Practices",
  "Testing, Debugging & Quality",
  "Advanced Techniques",
  "Industry Project & Real-World Use",
];