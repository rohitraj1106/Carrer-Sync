from __future__ import annotations

import json
from functools import lru_cache
from pathlib import Path


ALIASES = {
    "js": "JavaScript",
    "javascript": "JavaScript",
    "node": "Node.js",
    "nodejs": "Node.js",
    "reactjs": "React",
    "react.js": "React",
    "tailwind": "Tailwind CSS",
    "postgres": "PostgreSQL",
    "mongo": "MongoDB",
    "ml": "Machine Learning",
    "ai": "Machine Learning",
    "scikit learn": "Scikit-learn",
}


@lru_cache(maxsize=1)
def load_taxonomy() -> dict[str, list[str]]:
    """Load the local skill taxonomy JSON file."""
    taxonomy_path = Path(__file__).resolve().parents[1] / "data" / "skills_taxonomy.json"
    return json.loads(taxonomy_path.read_text(encoding="utf-8"))


def all_skills() -> list[str]:
    """Return all skills in the configured taxonomy."""
    return [skill for skills in load_taxonomy().values() for skill in skills]


def normalize_skill_key(skill: str) -> str:
    """Normalize a skill string for matching."""
    return " ".join(skill.strip().lower().split())


def canonicalize_skill(skill: str) -> str:
    """Resolve a skill alias to its canonical taxonomy label."""
    key = normalize_skill_key(skill)
    if key in ALIASES:
        return ALIASES[key]
    return next((item for item in all_skills() if normalize_skill_key(item) == key), skill.strip())


def get_skill_category(skill: str) -> str:
    """Return the taxonomy category for a skill."""
    key = normalize_skill_key(canonicalize_skill(skill))
    for category, skills in load_taxonomy().items():
        if any(normalize_skill_key(item) == key for item in skills):
            return category
    return "tools"
