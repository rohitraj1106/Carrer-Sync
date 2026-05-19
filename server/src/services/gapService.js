import { SKILL_TAXONOMY, allSkills, canonicalizeSkill, getSkillCategory, normalizeSkillKey } from "./skillTaxonomy.js";

/**
 * Extracts known taxonomy skills from free text.
 * @param {string} text Source text.
 * @returns {string[]} Canonical skill labels found in text.
 */
export const extractSkillsFromText = (text = "") => {
  const normalizedText = ` ${text.toLowerCase().replace(/[^a-z0-9#+./\s-]/g, " ")} `;
  const found = allSkills().filter((skill) => {
    const pattern = new RegExp(`(^|[^a-z0-9+#])${normalizeSkillKey(skill).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9+#]|$)`, "i");
    return pattern.test(normalizedText);
  });
  return [...new Set(found.map(canonicalizeSkill))].sort();
};

/**
 * Counts how often each skill appears in source text.
 * @param {string} text Source text.
 * @param {string[]} skills Skill labels to count.
 * @returns {Map<string, number>} Frequency by skill.
 */
export const countSkillFrequency = (text, skills) => {
  const lowerText = text.toLowerCase();
  return new Map(skills.map((skill) => {
    const escaped = normalizeSkillKey(skill).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matches = lowerText.match(new RegExp(escaped, "g"));
    return [skill, Math.max(matches?.length ?? 0, 1)];
  }));
};

/**
 * Converts skill frequency into roadmap priority.
 * @param {number} frequency Number of mentions in a job description.
 * @returns {string} Priority label.
 */
export const assignPriority = (frequency) => {
  if (frequency >= 3) return "critical";
  if (frequency === 2) return "important";
  return "optional";
};

/**
 * Calculates match percentage and missing skills.
 * @param {string[]} userSkills Skills extracted from resume.
 * @param {string[]} requiredSkills Skills extracted from target role.
 * @param {string} rawJobDescription Original job description.
 * @returns {object} Gap score payload.
 */
export const calculateGapScore = (userSkills = [], requiredSkills = [], rawJobDescription = "") => {
  const userSet = new Set(userSkills.map(canonicalizeSkill).map(normalizeSkillKey));
  const required = [...new Set(requiredSkills.map(canonicalizeSkill))].sort();
  const matchedSkills = required.filter((skill) => userSet.has(normalizeSkillKey(skill)));
  const missing = required.filter((skill) => !userSet.has(normalizeSkillKey(skill)));
  const frequencies = countSkillFrequency(rawJobDescription, required);
  const maxFrequency = Math.max(...frequencies.values(), 1);
  const missingSkills = missing.map((skill) => ({
    skill,
    category: getSkillCategory(skill),
    priority: assignPriority(frequencies.get(skill) ?? 1),
    weight: Number(((frequencies.get(skill) ?? 1) / maxFrequency).toFixed(2))
  })).sort((a, b) => b.weight - a.weight || a.skill.localeCompare(b.skill));
  const categoryScores = Object.fromEntries(Object.entries(SKILL_TAXONOMY).map(([category, skills]) => {
    const categoryRequired = required.filter((skill) => skills.some((item) => normalizeSkillKey(item) === normalizeSkillKey(skill)));
    const categoryMatched = matchedSkills.filter((skill) => categoryRequired.includes(skill));
    const score = categoryRequired.length ? (categoryMatched.length / categoryRequired.length) * 100 : 100;
    return [category, Number(score.toFixed(1))];
  }));
  const overallMatch = required.length ? (matchedSkills.length / required.length) * 100 : 0;
  return { overallMatch: Number(overallMatch.toFixed(1)), matchedSkills, missingSkills, categoryScores };
};

/**
 * Builds a three-phase learning roadmap from missing skills.
 * @param {object[]} missingSkills Prioritized missing skill objects.
 * @returns {object[]} Roadmap phases.
 */
export const buildRoadmap = (missingSkills = []) => {
  const phases = [
    { phase: 1, label: "Phase 1 - Foundations (0-1 month)", priority: "critical" },
    { phase: 2, label: "Phase 2 - Applied practice (1-3 months)", priority: "important" },
    { phase: 3, label: "Phase 3 - Portfolio polish (3-6 months)", priority: "optional" }
  ];
  return phases.map((phase) => {
    const skills = missingSkills.filter((item) => item.priority === phase.priority).map((item) => item.skill);
    return { phase: phase.phase, label: phase.label, skills, estimatedWeeks: Math.max(1, Math.ceil(skills.length * 1.5)) };
  });
};
