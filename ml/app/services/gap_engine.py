from __future__ import annotations

import re

from app.services.taxonomy import canonicalize_skill, get_skill_category, load_taxonomy, normalize_skill_key


def count_skill_frequency(text: str, skills: list[str]) -> dict[str, int]:
    """Count mentions for each skill in a job description."""
    lower_text = text.lower()
    frequencies: dict[str, int] = {}
    for skill in skills:
        matches = re.findall(re.escape(normalize_skill_key(skill)), lower_text)
        frequencies[skill] = max(len(matches), 1)
    return frequencies


def assign_priority(frequency: int) -> str:
    """Convert mention frequency into a deterministic priority label."""
    if frequency >= 3:
        return "critical"
    if frequency == 2:
        return "important"
    return "optional"


def calculate_gap_score(user_skills: list[str], required_skills: list[str], job_description: str) -> dict:
    """Calculate match, missing skills, and category-level coverage."""
    user_set = {normalize_skill_key(canonicalize_skill(skill)) for skill in user_skills}
    required = sorted({canonicalize_skill(skill) for skill in required_skills})
    matched = [skill for skill in required if normalize_skill_key(skill) in user_set]
    missing = [skill for skill in required if normalize_skill_key(skill) not in user_set]
    frequencies = count_skill_frequency(job_description, required)
    max_frequency = max(frequencies.values(), default=1)
    missing_skills = [
        {
            "skill": skill,
            "category": get_skill_category(skill),
            "priority": assign_priority(frequencies.get(skill, 1)),
            "weight": round(frequencies.get(skill, 1) / max_frequency, 2),
        }
        for skill in missing
    ]
    category_scores = {}
    for category, category_skills in load_taxonomy().items():
        category_keys = {normalize_skill_key(skill) for skill in category_skills}
        category_required = [skill for skill in required if normalize_skill_key(skill) in category_keys]
        category_matched = [skill for skill in matched if normalize_skill_key(skill) in category_keys]
        category_scores[category] = round((len(category_matched) / len(category_required)) * 100, 1) if category_required else 100
    overall = round((len(matched) / len(required)) * 100, 1) if required else 0
    return {
        "overallMatch": overall,
        "matchedSkills": matched,
        "missingSkills": sorted(missing_skills, key=lambda item: (-item["weight"], item["skill"])),
        "categoryScores": category_scores,
    }
