export const SKILL_TAXONOMY = {
  programming: ["Python", "JavaScript", "TypeScript", "Java", "C++", "C#", "Go", "Rust", "PHP", "Ruby", "Swift", "Kotlin", "R", "MATLAB", "Scala"],
  web_frontend: ["React", "Vue.js", "Angular", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Redux", "GraphQL", "REST API", "Webpack", "Vite"],
  web_backend: ["Node.js", "Express.js", "FastAPI", "Django", "Flask", "Spring Boot", "Laravel", "Ruby on Rails", "gRPC", "WebSockets", "Microservices"],
  data_science: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "Data Analysis", "Data Visualization", "Statistical Modeling", "Feature Engineering", "A/B Testing", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch", "Keras", "Matplotlib", "Seaborn", "Plotly"],
  databases: ["SQL", "MySQL", "PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Firebase", "DynamoDB", "Cassandra", "Neo4j", "SQLite"],
  cloud_devops: ["AWS", "GCP", "Azure", "Docker", "Kubernetes", "CI/CD", "Terraform", "GitHub Actions", "Jenkins", "Linux", "Bash scripting", "Nginx"],
  design: ["Figma", "Adobe XD", "UI/UX Design", "Wireframing", "Prototyping", "User Research", "Accessibility", "Design Systems", "Sketch"],
  tools: ["Git", "GitHub", "Jira", "Postman", "VS Code", "Jupyter Notebook", "Tableau", "Power BI", "Excel", "Notion", "Slack", "Confluence"],
  soft_skills: ["Communication", "Teamwork", "Problem Solving", "Leadership", "Time Management", "Critical Thinking", "Adaptability", "Mentoring"],
  certifications: ["AWS Certified Solutions Architect", "Google Cloud Professional", "TensorFlow Developer Certificate", "PMP", "Scrum Master", "CPA"]
};

export const SKILL_ALIASES = {
  js: "JavaScript",
  javascript: "JavaScript",
  node: "Node.js",
  nodejs: "Node.js",
  reactjs: "React",
  "react.js": "React",
  "tailwind": "Tailwind CSS",
  postgres: "PostgreSQL",
  mongo: "MongoDB",
  "machine-learning": "Machine Learning",
  ml: "Machine Learning",
  ai: "Machine Learning",
  "scikit learn": "Scikit-learn"
};

/**
 * Normalizes a skill string for matching.
 * @param {string} skill Raw skill value.
 * @returns {string} Canonical lowercase skill key.
 */
export const normalizeSkillKey = (skill) => skill.trim().toLowerCase().replace(/\s+/g, " ");

/**
 * Resolves a raw skill value to its canonical taxonomy label when possible.
 * @param {string} skill Raw skill candidate.
 * @returns {string} Canonical skill label.
 */
export const canonicalizeSkill = (skill) => {
  const key = normalizeSkillKey(skill);
  const alias = SKILL_ALIASES[key];
  if (alias) return alias;
  return allSkills().find((item) => normalizeSkillKey(item) === key) ?? skill.trim();
};

/**
 * Returns every configured skill label.
 * @returns {string[]} Flattened skill list.
 */
export const allSkills = () => Object.values(SKILL_TAXONOMY).flat();

/**
 * Finds the taxonomy category for a skill.
 * @param {string} skill Skill label.
 * @returns {string} Category name.
 */
export const getSkillCategory = (skill) => {
  const key = normalizeSkillKey(canonicalizeSkill(skill));
  const match = Object.entries(SKILL_TAXONOMY).find(([, skills]) => skills.some((item) => normalizeSkillKey(item) === key));
  return match?.[0] ?? "tools";
};
