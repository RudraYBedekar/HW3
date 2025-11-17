from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import init_db
from app.routers.surveys import router as surveys_router  # CORRECT IMPORT

app = FastAPI(
    title="Student Survey API",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    init_db()

# Your API routes
app.include_router(surveys_router, prefix="/api")

@app.get("/")
def root():
    return {"message": "Student Survey API", "version": "1.0.0"}

@app.get("/health")
def health():
    return {"status": "healthy"}
