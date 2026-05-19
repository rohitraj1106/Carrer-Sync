from pydantic import BaseModel, Field


class ExtractRequest(BaseModel):
    """Request body for skill extraction."""

    text: str = Field(..., min_length=1)


class GapRequest(BaseModel):
    """Request body for gap scoring."""

    user_skills: list[str] = Field(default_factory=list)
    required_skills: list[str] = Field(default_factory=list)
    job_description: str = ""


class ParseResumeRequest(BaseModel):
    """Request body for text-based resume parsing."""

    text: str = Field(..., min_length=1)
    file_name: str = "resume.txt"
