import { buildRole } from "../curriculumFactory";
import { ROLE_DEFINITIONS } from "../roleDefinitions";

const definition = ROLE_DEFINITIONS.find((item) => item.id === "project-coordinator");

const roleCurriculum = buildRole(definition);

export default roleCurriculum;
