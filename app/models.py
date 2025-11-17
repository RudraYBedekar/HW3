"""SQLModel database models."""
from sqlmodel import SQLModel, Field, Column, DateTime
from datetime import date, datetime
from typing import Optional
from sqlalchemy import func


class Survey(SQLModel, table=True):
    """Survey model for database table."""
    
    __tablename__ = "surveys"
    
    id: Optional[int] = Field(default=None, primary_key=True)
    first_name: str
    last_name: str
    street_address: str
    city: str
    state: str
    zip: str
    telephone_number: str
    email: str
    date_of_survey: date
    
    # Survey options - stored as JSON strings in MySQL
    liked_most: str  # JSON array: ["students","location",...]
    interested_in: str  # Single value: "friends", "television", etc.
    likelihood_to_recommend: str  # Single value: "Very Likely", "Likely", "Unlikely"
    
    created_at: Optional[datetime] = Field(
        default_factory=datetime.utcnow,
        sa_column=Column(DateTime, default=func.now())
    )
    updated_at: Optional[datetime] = Field(
        default_factory=datetime.utcnow,
        sa_column=Column(DateTime, default=func.now(), onupdate=func.now())
    )


