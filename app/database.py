"""Database connection and session management."""
from sqlmodel import SQLModel, create_engine, Session
from app.config import settings
import pymysql

# Ensure PyMySQL is loaded
pymysql.install_as_MySQLdb()

# Create MySQL connection string
DATABASE_URL = (
    f"mysql+pymysql://{settings.MYSQL_USER}:{settings.MYSQL_PASSWORD}"
    f"@{settings.MYSQL_HOST}:{settings.MYSQL_PORT}/{settings.MYSQL_DATABASE}"
)

# Create engine
engine = create_engine(DATABASE_URL, echo=True)


def init_db():
    """Initialize database tables."""
    SQLModel.metadata.create_all(engine)


def get_session():
    """Dependency to get a SQLModel session."""
    with Session(engine) as session:
        yield session
