import { buildRole } from "../curriculumFactory";
import { ROLE_DEFINITIONS } from "../roleDefinitions";

const definition = ROLE_DEFINITIONS.find((item) => item.id === "qa-testing");

const roleCurriculum = buildRole(definition);

export default roleCurriculum;
