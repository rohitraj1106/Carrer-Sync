from fastapi import APIRouter

from app.schemas import ExtractRequest, GapRequest, ParseResumeRequest
from app.services.gap_engine import calculate_gap_score
from app.services.skill_matcher import extract_skills, parse_resume_text

router = APIRouter(tags=["nlp"])


@router.post("/extract/skills")
def extract_skill_endpoint(payload: ExtractRequest) -> dict:
    """Extract skills from text."""
    return {"success": True, "data": {"skills": extract_skills(payload.text)}}


@router.post("/parse/resume")
def parse_resume_endpoint(payload: ParseResumeRequest) -> dict:
    """Parse text extracted from a resume."""
    return {"success": True, "data": {"resume": parse_resume_text(payload.text, payload.file_name)}}


@router.post("/gap/score")
def gap_score_endpoint(payload: GapRequest) -> dict:
    """Calculate skill gap metrics."""
    score = calculate_gap_score(payload.user_skills, payload.required_skills, payload.job_description)
    return {"success": True, "data": {"score": score}}
