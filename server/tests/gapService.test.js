import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { calculateGapScore, extractSkillsFromText } from "../src/services/gapService.js";

describe("gapService", () => {
  it("extracts taxonomy skills from text", () => {
    const skills = extractSkillsFromText("We need React, Node.js, SQL, and Docker experience.");
    assert.deepEqual(skills, ["Docker", "Node.js", "React", "SQL"]);
  });

  it("calculates matched and missing skills", () => {
    const report = calculateGapScore(["React", "SQL"], ["React", "Python", "SQL"], "Python Python React SQL");
    assert.equal(report.overallMatch, 66.7);
    assert.deepEqual(report.matchedSkills, ["React", "SQL"]);
    assert.equal(report.missingSkills[0].skill, "Python");
    assert.equal(report.missingSkills[0].priority, "important");
  });
});
