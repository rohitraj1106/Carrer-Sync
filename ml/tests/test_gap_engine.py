from app.services.gap_engine import calculate_gap_score
from app.services.skill_matcher import extract_skills


def test_extract_skills_finds_taxonomy_terms() -> None:
    """Ensure skill matcher finds known taxonomy terms."""
    assert extract_skills("Python, React and MongoDB") == ["MongoDB", "Python", "React"]


def test_calculate_gap_score_marks_missing_skills() -> None:
    """Ensure gap engine calculates match and priority."""
    score = calculate_gap_score(["React"], ["React", "Python"], "Python Python React")
    assert score["overallMatch"] == 50
    assert score["matchedSkills"] == ["React"]
    assert score["missingSkills"][0]["skill"] == "Python"
