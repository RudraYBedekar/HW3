"""Database connection and session management."""
from sqlmodel import SQLModel, create_engine, Session
from app.config import settings  # if your files live under an 'app' package; see note below

# Build the DSN
DATABASE_URL = (
    f"mysql+pymysql://{settings.MYSQL_USER}:{settings.MYSQL_PASSWORD}"
    f"@{settings.MYSQL_HOST}:{settings.MYSQL_PORT}/{settings.MYSQL_DATABASE}"
)

# RDS hardening:
# - pool_pre_ping=True avoids 'MySQL server has gone away' on idle
# - pool_recycle=3600 forces reconnection at most hourly
# - echo=settings.API_DEBUG to toggle SQL logging via .env
engine = create_engine(
    DATABASE_URL,
    echo=settings.API_DEBUG,
    pool_pre_ping=True,
    pool_recycle=3600,
    future=True,
)

def init_db():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session
