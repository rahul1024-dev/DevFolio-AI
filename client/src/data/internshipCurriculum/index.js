import softwareDeveloper from "./roles/software-developer";
import frontendDeveloper from "./roles/frontend-developer";
import backendDeveloper from "./roles/backend-developer";
import fullStackDeveloper from "./roles/full-stack-developer";
import qaTesting from "./roles/qa-testing";
import devopsEngineer from "./roles/devops-engineer";
import aiEngineer from "./roles/ai-engineer";
import cybersecurityEngineer from "./roles/cybersecurity-engineer";
import cybersecurityAnalyst from "./roles/cybersecurity-analyst";
import cloudEngineer from "./roles/cloud-engineer";
import cloudArchitect from "./roles/cloud-architect";
import dataAnalyst from "./roles/data-analyst";
import businessAnalyst from "./roles/business-analyst";
import businessDevelopmentExecutive from "./roles/business-development-executive";
import dataScientist from "./roles/data-scientist";
import productAnalyst from "./roles/product-analyst";
import dataEngineer from "./roles/data-engineer";
import machineLearningEngineer from "./roles/machine-learning-engineer";
import embeddedEngineer from "./roles/embedded-engineer";
import electronicsEngineer from "./roles/electronics-engineer";
import electricalEngineer from "./roles/electrical-engineer";
import vlsiEngineer from "./roles/vlsi-engineer";
import roboticsEngineer from "./roles/robotics-engineer";
import hrRecruiter from "./roles/hr-recruiter";
import marketingExecutive from "./roles/marketing-executive";
import projectCoordinator from "./roles/project-coordinator";
import operationsExecutive from "./roles/operations-executive";
import productManager from "./roles/product-manager";
import sustainabilityEnvironmentalSpecialist from "./roles/sustainability-environmental-specialist";
import uiuxDesigner from "./roles/ui-ux-designer";

const INTERNSHIP_CURRICULUM = {
  "Software Developer": softwareDeveloper,
  "Frontend Developer": frontendDeveloper,
  "Backend Developer": backendDeveloper,
  "Full Stack Developer": fullStackDeveloper,
  "QA / Testing": qaTesting,
  "DevOps Engineer": devopsEngineer,
  "AI Engineer": aiEngineer,
  "Cybersecurity Engineer": cybersecurityEngineer,
  "Cybersecurity Analyst": cybersecurityAnalyst,
  "Cloud Engineer": cloudEngineer,
  "Cloud Architect": cloudArchitect,
  "Data Analyst": dataAnalyst,
  "Business Analyst": businessAnalyst,
  "Business Development Executive": businessDevelopmentExecutive,
  "Data Scientist": dataScientist,
  "Product Analyst": productAnalyst,
  "Data Engineer": dataEngineer,
  "Machine Learning Engineer": machineLearningEngineer,
  "Embedded Engineer": embeddedEngineer,
  "Electronics Engineer": electronicsEngineer,
  "Electrical Engineer": electricalEngineer,
  "VLSI Engineer": vlsiEngineer,
  "Robotics Engineer": roboticsEngineer,
  "HR / Recruiter": hrRecruiter,
  "Marketing Executive": marketingExecutive,
  "Project Coordinator": projectCoordinator,
  "Operations Executive": operationsExecutive,
  "Product Manager": productManager,
  "Sustainability / Environmental Specialist":
    sustainabilityEnvironmentalSpecialist,
  "UI/UX Designer": uiuxDesigner,
};

export { INTERNSHIP_CURRICULUM };

export default INTERNSHIP_CURRICULUM;