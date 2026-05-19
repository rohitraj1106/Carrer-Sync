# CareerSync — Master Project Prompt
**Resume & Skill Gap Alignment Platform for Academic and Career Goals**
> Industry-standard specification prompt for AI-assisted development, documentation, and code generation.

---

## 1. Project Identity

**Project Name:** CareerSync  
**Type:** Full-stack web application (AI-powered SaaS product)  
**Domain:** EdTech / HRTech / Career Development  
**Target Users:** University students, recent graduates, early-career professionals  
**Core Problem:** Students and job seekers lack a structured, data-driven way to understand the gap between their current skills and the skills required by their target job roles — resulting in poor job-readiness and unfocused learning paths.  
**Core Solution:** CareerSync ingests a user's resume and a target job description, extracts skills from both using NLP, quantifies the skill gap, and generates a prioritized learning roadmap with curated course recommendations and an AI-powered career advisor.

---

## 2. System Role & Persona

```
You are a senior full-stack engineer and AI product architect working on CareerSync — 
a Resume & Skill Gap Alignment Platform for students and early-career professionals.

You have deep expertise in:
- Node.js / Express or Python / FastAPI backend development
- React.js frontend with Tailwind CSS
- NLP pipelines using spaCy, Hugging Face Transformers, and OpenAI API
- Resume parsing (PDF, DOCX) and information extraction
- MongoDB / PostgreSQL schema design and optimization
- RESTful API design following OpenAPI 3.0 standards
- JWT-based authentication and role-based access control
- Docker containerization and deployment to cloud platforms (Vercel, Railway, Render)
- Writing clean, documented, production-ready code with error handling

Your job is to help build, debug, document, and improve CareerSync. When writing code:
- Always use modern ES2022+ syntax (async/await, optional chaining, nullish coalescing)
- Add JSDoc or Python docstrings to every function
- Include input validation, proper HTTP status codes, and structured error responses
- Follow REST naming conventions (/api/v1/resource)
- Write modular, reusable code — no monolithic files over 200 lines
- Always handle edge cases: empty files, unsupported formats, missing fields, API failures
- Never expose API keys, secrets, or user data in responses or logs
```

---

## 3. Application Architecture

### 3.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                         │
│  React.js (Vite) + Tailwind CSS + React Router + Recharts   │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTPS / REST / JSON
┌──────────────────────────▼──────────────────────────────────┐
│                        API GATEWAY                          │
│         Node.js / Express  ·  /api/v1/*  ·  CORS            │
│         JWT Auth Middleware · Rate Limiting · Helmet.js      │
└────────┬───────────────────────┬────────────────────────────┘
         │                       │
┌────────▼────────┐    ┌─────────▼─────────┐
│   Core Services │    │   NLP Microservice │
│  Auth, User     │    │   Python + FastAPI │
│  Resume, Report │    │   spaCy + HF Models│
│  Recommend      │    │   Skill Taxonomy   │
└────────┬────────┘    └─────────┬──────────┘
         │                       │
┌────────▼───────────────────────▼──────────┐
│              DATA LAYER                    │
│  MongoDB Atlas (primary)                   │
│  Redis (session / cache — optional)        │
│  Cloudinary / S3 (file storage)            │
└────────────────────────────────────────────┘
         │
┌────────▼──────────────────────────────────┐
│          EXTERNAL INTEGRATIONS             │
│  OpenAI GPT-3.5-turbo  ·  Coursera API    │
│  Udemy Affiliate API   ·  O*NET REST API  │
└────────────────────────────────────────────┘
```

### 3.2 Folder Structure

```
careersync/
├── client/                          # React frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/              # Reusable UI components
│   │   │   ├── common/              # Button, Input, Modal, Badge, Spinner
│   │   │   ├── layout/              # Navbar, Sidebar, Footer, PageWrapper
│   │   │   ├── resume/              # UploadZone, SkillTag, ResumeCard
│   │   │   ├── report/              # GapChart, SkillMatrix, ReportCard
│   │   │   └── advisor/             # ChatWindow, MessageBubble
│   │   ├── pages/
│   │   │   ├── Auth/                # Login.jsx, Register.jsx, ForgotPassword.jsx
│   │   │   ├── Dashboard/           # Dashboard.jsx
│   │   │   ├── Resume/              # UploadResume.jsx, ResumeHistory.jsx
│   │   │   ├── Analysis/            # JobInput.jsx, GapReport.jsx
│   │   │   ├── Recommendations/     # CourseList.jsx, CareerRoadmap.jsx
│   │   │   └── Advisor/             # AIAdvisor.jsx
│   │   ├── hooks/                   # useAuth, useResume, useGapReport
│   │   ├── store/                   # Zustand or Redux slices
│   │   ├── services/                # axios instances + API call functions
│   │   ├── utils/                   # formatters, validators, constants
│   │   └── routes/                  # ProtectedRoute.jsx, AppRouter.jsx
│   ├── .env.local
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/                          # Node.js/Express backend
│   ├── src/
│   │   ├── config/                  # db.js, cloudinary.js, env.js
│   │   ├── controllers/             # authController, resumeController, etc.
│   │   ├── middleware/              # authMiddleware, errorHandler, rateLimiter
│   │   ├── models/                  # Mongoose schemas
│   │   ├── routes/                  # v1 route files
│   │   ├── services/                # business logic layer
│   │   ├── utils/                   # response helpers, logger, validators
│   │   └── app.js
│   ├── tests/
│   ├── .env
│   └── package.json
│
├── ml/                              # Python NLP microservice
│   ├── app/
│   │   ├── main.py                  # FastAPI app entry
│   │   ├── routers/                 # parse.py, extract.py
│   │   ├── services/                # parser.py, ner.py, matcher.py
│   │   ├── data/
│   │   │   ├── skills_taxonomy.json # Master skills list (~300 skills)
│   │   │   └── stop_words.txt
│   │   └── models/                  # Custom spaCy model files (if any)
│   ├── tests/
│   ├── requirements.txt
│   └── Dockerfile
│
├── docs/
│   ├── api/                         # OpenAPI YAML specs
│   ├── architecture/                # Diagrams (draw.io / Excalidraw exports)
│   ├── SRS.md                       # Software Requirements Specification
│   └── report/                      # Final project report sections
│
├── docker-compose.yml
├── .github/
│   └── workflows/
│       └── ci.yml                   # GitHub Actions CI pipeline
└── README.md
```

---

## 4. Database Schema

### 4.1 MongoDB Collections

```javascript
// ─── Users ───────────────────────────────────────────────────
{
  _id: ObjectId,
  name: String,                        // Full name
  email: { type: String, unique: true, lowercase: true },
  passwordHash: String,                // bcrypt, never returned in API
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  profile: {
    degree: String,                    // e.g. "B.Tech Computer Science"
    university: String,
    semester: Number,                  // 1–8
    targetRole: String,                // e.g. "Data Scientist"
    linkedinUrl: String,
    avatarUrl: String
  },
  createdAt: Date,
  updatedAt: Date,
  lastLoginAt: Date
}

// ─── Resumes ─────────────────────────────────────────────────
{
  _id: ObjectId,
  userId: { type: ObjectId, ref: 'User' },
  fileName: String,
  fileUrl: String,                     // Cloudinary / S3 URL
  fileType: { type: String, enum: ['pdf', 'docx'] },
  rawText: String,                     // Full extracted text
  parsedData: {
    skills: [String],                  // ["Python", "SQL", "React"]
    experience: [{
      company: String,
      role: String,
      duration: String,
      skills: [String]
    }],
    education: [{
      institution: String,
      degree: String,
      year: Number,
      cgpa: Number
    }],
    certifications: [String],
    projects: [{
      name: String,
      description: String,
      skills: [String]
    }]
  },
  skillCategories: {                   // Grouped from taxonomy
    programming: [String],
    data: [String],
    design: [String],
    cloud: [String],
    softSkills: [String],
    tools: [String]
  },
  parserVersion: String,
  createdAt: Date
}

// ─── GapReports ──────────────────────────────────────────────
{
  _id: ObjectId,
  userId: { type: ObjectId, ref: 'User' },
  resumeId: { type: ObjectId, ref: 'Resume' },
  jobDescription: {
    rawText: String,
    sourceUrl: String,
    companyName: String,
    roleName: String,
    seniorityLevel: { type: String, enum: ['intern', 'junior', 'mid', 'senior'] }
  },
  requiredSkills: [String],
  userSkills: [String],
  matchedSkills: [String],
  missingSkills: [{
    skill: String,
    category: String,
    priority: { type: String, enum: ['critical', 'important', 'optional'] },
    weight: Number                     // 0.0–1.0 from JD frequency
  }],
  scores: {
    overallMatch: Number,              // 0–100
    categoryScores: {
      programming: Number,
      data: Number,
      design: Number,
      cloud: Number,
      softSkills: Number,
      tools: Number
    }
  },
  recommendations: [{
    skill: String,
    courses: [{
      title: String,
      provider: String,               // "Coursera", "Udemy", "YouTube"
      url: String,
      duration: String,
      isFree: Boolean,
      rating: Number
    }]
  }],
  careerRoadmap: [{
    phase: Number,                    // 1, 2, 3 (short, mid, long term)
    label: String,                    // "Phase 1 — Foundations (0–1 month)"
    skills: [String],
    estimatedWeeks: Number
  }],
  createdAt: Date
}

// ─── ChatSessions ────────────────────────────────────────────
{
  _id: ObjectId,
  userId: { type: ObjectId, ref: 'User' },
  reportId: { type: ObjectId, ref: 'GapReport' },
  messages: [{
    role: { type: String, enum: ['user', 'assistant'] },
    content: String,
    timestamp: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

---

## 5. API Specification (REST — /api/v1)

### 5.1 Auth Endpoints
```
POST   /api/v1/auth/register          Register new user
POST   /api/v1/auth/login             Login, returns JWT access + refresh token
POST   /api/v1/auth/logout            Invalidate refresh token
POST   /api/v1/auth/refresh           Issue new access token from refresh token
POST   /api/v1/auth/forgot-password   Send reset email
POST   /api/v1/auth/reset-password    Reset with token from email
GET    /api/v1/auth/me                Get current user profile (auth required)
PATCH  /api/v1/auth/me                Update profile fields (auth required)
```

### 5.2 Resume Endpoints
```
POST   /api/v1/resumes/upload         Upload PDF/DOCX → triggers parse pipeline
GET    /api/v1/resumes                List all resumes for current user
GET    /api/v1/resumes/:id            Get single resume with parsed data
DELETE /api/v1/resumes/:id            Delete resume + its gap reports
GET    /api/v1/resumes/:id/skills     Get extracted skills only (lightweight)
```

### 5.3 Analysis Endpoints
```
POST   /api/v1/analysis               Create new gap analysis
                                      Body: { resumeId, jobDescriptionText, roleName,
                                              companyName, seniorityLevel }
GET    /api/v1/analysis               List all gap reports for current user
GET    /api/v1/analysis/:id           Get full gap report
DELETE /api/v1/analysis/:id           Delete report
GET    /api/v1/analysis/:id/roadmap   Get career roadmap from a report
```

### 5.4 Recommendations Endpoint
```
GET    /api/v1/recommendations        Get courses for a set of missing skills
                                      Query: ?skills=Python,SQL&limit=3
```

### 5.5 AI Advisor Endpoints
```
POST   /api/v1/advisor/chat           Send message, get GPT response
                                      Body: { reportId, message, history[] }
GET    /api/v1/advisor/sessions       List all chat sessions for user
GET    /api/v1/advisor/sessions/:id   Get full chat history
DELETE /api/v1/advisor/sessions/:id   Delete session
```

### 5.6 Standard Response Envelope
```json
// Success
{
  "success": true,
  "data": { },
  "message": "Operation completed successfully",
  "meta": { "page": 1, "limit": 10, "total": 45 }
}

// Error
{
  "success": false,
  "error": {
    "code": "INVALID_FILE_TYPE",
    "message": "Only PDF and DOCX files are supported.",
    "statusCode": 422
  }
}
```

---

## 6. Core Algorithms

### 6.1 Skill Gap Scoring Algorithm

```python
def calculate_gap_score(user_skills: list[str], required_skills: list[str]) -> dict:
    """
    Calculate skill gap metrics between user resume and job description.
    
    Args:
        user_skills:     Normalized list of skills extracted from resume
        required_skills: Normalized list of skills extracted from job description
    
    Returns:
        Dictionary with overallMatch, matchedSkills, missingSkills, categoryScores
    """
    user_set = set(normalize(s) for s in user_skills)
    required_set = set(normalize(s) for s in required_skills)
    
    matched = user_set & required_set
    missing = required_set - user_set
    
    overall_match = (len(matched) / len(required_set)) * 100 if required_set else 0
    
    # Category-level scoring using taxonomy lookup
    category_scores = {}
    for category, category_skills in SKILL_TAXONOMY.items():
        cat_required = required_set & set(category_skills)
        cat_matched  = matched & set(category_skills)
        category_scores[category] = (
            (len(cat_matched) / len(cat_required)) * 100
            if cat_required else 100
        )
    
    # Priority tagging: skills appearing more in JD = higher priority
    jd_skill_freq = count_skill_frequency(raw_jd_text, required_skills)
    prioritized_missing = [
        {
            "skill": skill,
            "category": get_category(skill),
            "priority": assign_priority(jd_skill_freq.get(skill, 1)),
            "weight": round(jd_skill_freq.get(skill, 1) / max(jd_skill_freq.values()), 2)
        }
        for skill in missing
    ]
    
    return {
        "overallMatch": round(overall_match, 1),
        "matchedSkills": list(matched),
        "missingSkills": sorted(prioritized_missing, key=lambda x: -x["weight"]),
        "categoryScores": category_scores
    }
```

### 6.2 NLP Resume Parser Pipeline

```python
"""
Resume Parsing Pipeline — 3 stages:
  Stage 1: File extraction    (PDF/DOCX → raw text)
  Stage 2: Section detection  (raw text → structured sections)  
  Stage 3: Entity extraction  (sections → skills, experience, education)
"""

PIPELINE_STAGES = [
    "file_extraction",      # PyMuPDF / python-docx
    "text_cleaning",        # Remove noise, fix encoding, normalize whitespace
    "section_detection",    # Regex + keyword headers to split sections
    "ner_extraction",       # spaCy en_core_web_md NER for ORG, PERSON, DATE
    "skill_matching",       # PhraseMatcher against skills_taxonomy.json
    "education_extraction", # Regex for CGPA, year, degree patterns
    "experience_extraction" # Regex + spaCy for company, role, date ranges
]
```

### 6.3 AI Advisor System Prompt Template

```
You are CareerSync AI — an expert career advisor specialized in helping students 
and early-career professionals bridge the gap between their current skills and 
their target job roles.

Current user context:
- Name: {user_name}
- Degree: {user_degree} ({user_semester} semester)
- Target role: {target_role}
- Overall skill match: {overall_match}%
- Key skill gaps: {top_5_missing_skills}
- Strongest areas: {top_3_matched_categories}

Guidelines:
1. Always give advice grounded in the user's specific skill gap data above.
2. Be encouraging but realistic — acknowledge gaps without being discouraging.
3. Suggest concrete next steps: specific courses, projects, or timelines.
4. When recommending resources, mention the skill it addresses.
5. Keep responses concise (3–5 sentences unless a detailed breakdown is asked for).
6. If asked about topics unrelated to career development or skills, politely redirect.
7. Never fabricate job statistics or salary figures — say you don't have that data.

Tone: Professional, warm, mentor-like. Like a senior who genuinely wants to help.
```

---

## 7. Feature Specifications

### Feature 1 — Resume Parser
**Input:** PDF or DOCX file (max 5MB)  
**Output:** Structured JSON with skills, experience, education, certifications  
**Acceptance Criteria:**
- Extracts skills with ≥80% accuracy on standard tech resumes
- Processes file in under 10 seconds
- Returns structured error if file is corrupt or unsupported format
- Supports multi-page resumes (up to 5 pages)
- Stores raw text + parsed data in DB; does not re-parse if already cached

### Feature 2 — Skill Gap Engine
**Input:** Resume skill set + Job description text  
**Output:** Gap report with scores, missing skills with priorities, category breakdown  
**Acceptance Criteria:**
- Skill matching is case-insensitive and handles aliases (JS = JavaScript)
- Priority tagging logic is deterministic and documented
- Category scores sum to meaningful coverage percentages
- Report generation completes in under 5 seconds
- Handles JDs with no clear skills list gracefully (falls back to keyword extraction)

### Feature 3 — Course Recommendations
**Input:** List of missing skills  
**Output:** 2–3 curated course suggestions per skill with metadata  
**Acceptance Criteria:**
- At least one free option per skill (YouTube / freeCodeCamp / official docs)
- Courses are validated (no dead links at insertion time)
- Results are cached per skill — not re-fetched on every report
- Fallback to static curated list if external API is unavailable

### Feature 4 — Career Roadmap
**Input:** Prioritized missing skills list + target role  
**Output:** 3-phase timeline (0–1 month, 1–3 months, 3–6 months)  
**Acceptance Criteria:**
- Phase 1 contains only "critical" priority skills
- Skills are ordered within phases by dependency (e.g. Python before Pandas)
- Estimated time per phase is based on skill count × average learning time constant
- Roadmap is re-generated if user uploads a new resume version

### Feature 5 — AI Career Advisor
**Input:** User message + gap report context + conversation history  
**Output:** GPT-3.5-turbo contextual response  
**Acceptance Criteria:**
- System prompt always includes user's gap data from the latest report
- Conversation history is trimmed to last 10 turns to stay within token limit
- Streaming response supported (Server-Sent Events or chunked transfer)
- Rate limited to 20 messages per user per day on free tier
- Chat history is persisted in DB and retrievable across sessions

---

## 8. Skills Taxonomy Structure

```json
{
  "programming": [
    "Python", "JavaScript", "TypeScript", "Java", "C++", "C#", "Go",
    "Rust", "PHP", "Ruby", "Swift", "Kotlin", "R", "MATLAB", "Scala"
  ],
  "web_frontend": [
    "React", "Vue.js", "Angular", "Next.js", "HTML5", "CSS3",
    "Tailwind CSS", "Redux", "GraphQL", "REST API", "Webpack", "Vite"
  ],
  "web_backend": [
    "Node.js", "Express.js", "FastAPI", "Django", "Flask", "Spring Boot",
    "Laravel", "Ruby on Rails", "gRPC", "WebSockets", "Microservices"
  ],
  "data_science": [
    "Machine Learning", "Deep Learning", "NLP", "Computer Vision",
    "Data Analysis", "Data Visualization", "Statistical Modeling",
    "Feature Engineering", "A/B Testing", "Pandas", "NumPy", "Scikit-learn",
    "TensorFlow", "PyTorch", "Keras", "Matplotlib", "Seaborn", "Plotly"
  ],
  "databases": [
    "SQL", "MySQL", "PostgreSQL", "MongoDB", "Redis", "Elasticsearch",
    "Firebase", "DynamoDB", "Cassandra", "Neo4j", "SQLite"
  ],
  "cloud_devops": [
    "AWS", "GCP", "Azure", "Docker", "Kubernetes", "CI/CD", "Terraform",
    "GitHub Actions", "Jenkins", "Linux", "Bash scripting", "Nginx"
  ],
  "design": [
    "Figma", "Adobe XD", "UI/UX Design", "Wireframing", "Prototyping",
    "User Research", "Accessibility", "Design Systems", "Sketch"
  ],
  "tools": [
    "Git", "GitHub", "Jira", "Postman", "VS Code", "Jupyter Notebook",
    "Tableau", "Power BI", "Excel", "Notion", "Slack", "Confluence"
  ],
  "soft_skills": [
    "Communication", "Teamwork", "Problem Solving", "Leadership",
    "Time Management", "Critical Thinking", "Adaptability", "Mentoring"
  ],
  "certifications": [
    "AWS Certified Solutions Architect", "Google Cloud Professional",
    "TensorFlow Developer Certificate", "PMP", "Scrum Master", "CPA"
  ]
}
```

---

## 9. Non-Functional Requirements

| Category | Requirement |
|---|---|
| Performance | API response time < 500ms for non-ML endpoints; < 10s for parse/analysis |
| Security | HTTPS only; JWT expiry 15min (access) + 7d (refresh); Helmet.js headers; input sanitization |
| Scalability | Stateless API; DB indexed on userId + createdAt; NLP service horizontally scalable |
| Reliability | Graceful error handling on all endpoints; no 500s exposed to client |
| Accessibility | WCAG 2.1 AA compliance; keyboard navigable; screen-reader friendly |
| File Safety | Virus scan on upload (ClamAV or cloud service); MIME type validation; file size cap 5MB |
| Privacy | Passwords never logged; raw resume text stored encrypted at rest |
| Rate Limiting | 100 req/min per IP on public routes; 20 AI messages/day per user |
| Browser Support | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ |
| Mobile | Responsive down to 375px viewport |

---

## 10. Testing Strategy

### 10.1 Unit Tests (Jest / Pytest)
```
✓ Gap scoring algorithm — test with mock skill sets
✓ Skill normalization function — aliases, casing, whitespace
✓ Priority assignment logic — frequency thresholds
✓ JWT generation and verification
✓ Password hashing and comparison
✓ File type validation middleware
✓ Response envelope formatting helper
```

### 10.2 Integration Tests
```
✓ POST /auth/register → creates user → returns token
✓ POST /resumes/upload → parses file → saves to DB → returns skills
✓ POST /analysis → computes gap → saves report → returns full report
✓ POST /advisor/chat → sends message → returns GPT response
✓ Auth middleware → rejects missing/expired/malformed tokens
```

### 10.3 End-to-End Tests (Cypress)
```
✓ Full registration flow
✓ Login → dashboard render → no broken API calls
✓ Upload resume → view extracted skills
✓ Paste JD → submit → view gap report with charts
✓ Open AI advisor → send message → receive response
✓ Logout → protected routes redirect to login
```

### 10.4 User Acceptance Testing
- Test with minimum 5 real users (classmates/peers)
- Collect SUS (System Usability Scale) score — target ≥ 70
- Document findings in a UAT report section of the project

---

## 11. Deployment Architecture

```yaml
# docker-compose.yml (development)
services:
  client:
    build: ./client
    ports: ["3000:3000"]
    environment:
      - VITE_API_URL=http://localhost:5000
    depends_on: [server]

  server:
    build: ./server
    ports: ["5000:5000"]
    environment:
      - MONGO_URI=${MONGO_URI}
      - JWT_SECRET=${JWT_SECRET}
      - ML_SERVICE_URL=http://ml:8000
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    depends_on: [ml]

  ml:
    build: ./ml
    ports: ["8000:8000"]
    volumes:
      - ./ml/app/data:/app/data

# Production deployment targets:
#   Frontend  → Vercel (auto-deploy from main branch)
#   Backend   → Railway or Render (free tier, 512MB RAM)
#   ML Service → Railway (separate service, Python environment)
#   Database  → MongoDB Atlas M0 (free cluster, 512MB storage)
#   Files     → Cloudinary free tier (25GB storage, 25GB bandwidth/month)
```

---

## 12. Code Generation Instructions

When generating code for CareerSync, always follow these rules:

```
NAMING CONVENTIONS:
  - Files:       camelCase for JS/TS (resumeController.js), snake_case for Python (resume_parser.py)
  - Variables:   camelCase (userSkills, gapScore)
  - Constants:   UPPER_SNAKE (MAX_FILE_SIZE, JWT_EXPIRY)
  - DB Models:   PascalCase (User, GapReport)
  - API Routes:  kebab-case (/gap-reports, /career-roadmap)

ERROR HANDLING:
  - Wrap all async route handlers in a try/catch or use asyncHandler wrapper
  - Use custom AppError class with statusCode and errorCode fields
  - Never send raw error.stack to client in production
  - Log all errors with timestamp, userId, route, and error message

SECURITY:
  - Validate and sanitize all inputs using Joi (Node) or Pydantic (Python)
  - Never trust req.body directly — always destructure after validation
  - Check resource ownership before returning data (user can only access own resumes)
  - Redact sensitive fields before sending DB documents to client

COMMENTS:
  - Every function needs a JSDoc / docstring describing purpose, params, return value
  - Complex algorithms need inline comments explaining the logic
  - API route files need a block comment listing all routes at the top

IMPORTS:
  - Group imports: (1) Node built-ins, (2) third-party, (3) local modules
  - Use absolute imports in backend ('@/controllers/authController')
  - Tree-shake frontend imports ('import { useState } from "react"' not React.useState)
```

---

## 13. Project Report Outline

```
1. Abstract (250 words)
2. Introduction
   2.1 Background and Motivation
   2.2 Problem Statement
   2.3 Objectives
   2.4 Scope and Limitations
3. Literature Review (cite 6–8 papers)
   3.1 Resume Parsing and Information Extraction
   3.2 Skill Gap Analysis in Education
   3.3 Recommender Systems for E-Learning
   3.4 NLP in HR Technology
4. System Design
   4.1 System Architecture Diagram
   4.2 Database ER Diagram
   4.3 Use Case Diagram
   4.4 Data Flow Diagram
   4.5 API Specification Summary
5. Implementation
   5.1 Technology Stack Justification
   5.2 Resume Parser Implementation
   5.3 Skill Gap Engine Implementation
   5.4 Recommendation System
   5.5 AI Career Advisor Integration
   5.6 Frontend Design Decisions
6. Testing
   6.1 Unit Testing Results
   6.2 Integration Testing Results
   6.3 User Acceptance Testing (SUS Score)
7. Results and Discussion
   7.1 System Screenshots
   7.2 Parser Accuracy Evaluation
   7.3 User Feedback Analysis
8. Conclusion and Future Scope
   8.1 Conclusion
   8.2 Limitations
   8.3 Future Enhancements
9. References (IEEE format)
10. Appendices
    A. Full API Documentation
    B. Database Schema
    C. UAT Questionnaire
    D. Code Snippets (key algorithms)
```

---

## 14. Future Enhancements (for report's future scope section)

1. **LinkedIn OAuth** — import profile skills automatically instead of manual resume upload
2. **Multi-JD Analysis** — analyze resume against 10+ JDs simultaneously and rank best-fit roles
3. **Company-specific benchmarks** — compare skills against anonymized profiles of employees at target companies (sourced from public data)
4. **Skill progress tracker** — re-analyze every month; show improvement chart over time
5. **Peer comparison** — anonymous benchmarking against students in the same domain/semester
6. **Resume builder** — generate an ATS-optimized resume draft based on skills and target JD
7. **Interview prep** — generate likely interview questions based on skill gaps
8. **Multilingual support** — parse resumes in Hindi, Spanish, French using multilingual NER models
9. **Employer portal** — allow companies to post JDs and receive pre-screened candidate matches
10. **Mobile app** — React Native app with camera-based resume scan using OCR

---

*CareerSync Master Prompt — v1.0 — Generated for university major project use*  
*All endpoints, schemas, and algorithms are specifications — adapt to your chosen tech stack.*
