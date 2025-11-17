"""Student Survey Application."""

from fastapi import FastAPI
from app.database import init_db
from app.routers import surveys

def create_app():
    app = FastAPI()
    init_db()
    app.include_router(surveys.router)
    return app

app = create_app()
