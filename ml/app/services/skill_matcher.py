from __future__ import annotations

import re

from app.services.taxonomy import all_skills, canonicalize_skill, normalize_skill_key


def extract_skills(text: str) -> list[str]:
    """Extract known taxonomy skills from raw text."""
    cleaned_text = re.sub(r"[^a-zA-Z0-9#+./\s-]", " ", text)
    normalized_text = f" {cleaned_text.lower()} "
    found: list[str] = []
    for skill in all_skills():
        escaped = re.escape(normalize_skill_key(skill))
        if re.search(rf"(^|[^a-z0-9+#]){escaped}([^a-z0-9+#]|$)", normalized_text, re.IGNORECASE):
            found.append(canonicalize_skill(skill))
    return sorted(set(found))


def parse_resume_text(text: str, file_name: str) -> dict:
    """Parse resume text into a minimal structured payload."""
    skills = extract_skills(text)
    return {
        "fileName": file_name,
        "rawText": " ".join(text.split()),
        "parsedData": {
            "skills": skills,
            "experience": [],
            "education": [],
            "certifications": [],
            "projects": [],
        },
        "parserVersion": "fastapi-taxonomy-v1",
    }
