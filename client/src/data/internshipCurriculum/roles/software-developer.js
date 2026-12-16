import { ROLE_DEFINITIONS } from "../roleDefinitions";

import programmingFundamentals from "../modules/programming-fundamentals";
import dataStructuresAlgorithms from "../modules/data-structures-algorithms";
import softwareDevelopment from "../modules/software-development";
import databasesApis from "../modules/databases-apis";
import testingDeployment from "../modules/testing-deployment";

const definition = ROLE_DEFINITIONS.find(
  (item) => item.id === "software-developer"
);

const softwareDeveloper = {
  id: definition.id,
  role: definition.role,
  category: definition.category,
  icon: "🎯",
  description:
    "Structured Software Developer internship curriculum covering programming fundamentals, data structures and algorithms, software development, databases and APIs, testing, and deployment.",
  skills: [
    programmingFundamentals,
    dataStructuresAlgorithms,
    softwareDevelopment,
    databasesApis,
    testingDeployment,
  ],
};

export default softwareDeveloper;
