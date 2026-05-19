from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers.extract import router as extract_router


def create_app() -> FastAPI:
    """Create and configure the CareerSync NLP FastAPI app."""
    app = FastAPI(title="CareerSync NLP Service", version="0.1.0")
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.include_router(extract_router, prefix="/api/v1")

    @app.get("/health")
    def health() -> dict:
        """Return service health status."""
        return {"success": True, "data": {"status": "ok"}}

    return app


app = create_app()
