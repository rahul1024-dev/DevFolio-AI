import { buildRole } from "../curriculumFactory";
import { ROLE_DEFINITIONS } from "../roleDefinitions";

const definition = ROLE_DEFINITIONS.find((item) => item.id === "product-manager");

const roleCurriculum = buildRole(definition);

export default roleCurriculum;
