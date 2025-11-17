"""Pydantic schemas for request/response validation."""
from pydantic import BaseModel, EmailStr, field_validator
from datetime import date, datetime
from typing import List, Optional


class SurveyBase(BaseModel):
    """Base survey schema with common fields."""
    first_name: str
    last_name: str
    street_address: str
    city: str
    state: str
    zip: str
    telephone_number: str
    email: EmailStr
    date_of_survey: date
    liked_most: List[str]
    interested_in: str
    likelihood_to_recommend: str
    
    @field_validator('liked_most')
    @classmethod
    def validate_liked_most(cls, v):
        valid_options = ["students", "location", "campus", "atmosphere", "dorm rooms", "sports"]
        for item in v:
            if item not in valid_options:
                raise ValueError(f"Invalid option: {item}. Must be one of {valid_options}")
        return v
    
    @field_validator('interested_in')
    @classmethod
    def validate_interested_in(cls, v):
        valid_options = ["friends", "television", "Internet", "other"]
        if v not in valid_options:
            raise ValueError(f"Invalid option: {v}. Must be one of {valid_options}")
        return v
    
    @field_validator('likelihood_to_recommend')
    @classmethod
    def validate_likelihood(cls, v):
        valid_options = ["Very Likely", "Likely", "Unlikely"]
        if v not in valid_options:
            raise ValueError(f"Invalid option: {v}. Must be one of {valid_options}")
        return v


class SurveyCreate(SurveyBase):
    """Schema for creating a new survey."""
    pass


class SurveyUpdate(BaseModel):
    """Schema for updating a survey (all fields optional)."""
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    street_address: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    zip: Optional[str] = None
    telephone_number: Optional[str] = None
    email: Optional[EmailStr] = None
    date_of_survey: Optional[date] = None
    liked_most: Optional[List[str]] = None
    interested_in: Optional[str] = None
    likelihood_to_recommend: Optional[str] = None


class SurveyResponse(SurveyBase):
    """Schema for survey response."""
    id: int
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True


