"""Survey CRUD endpoints."""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from typing import List
import json
from datetime import datetime

from app.database import get_session
from app.models import Survey
from app.schemas import SurveyCreate, SurveyUpdate, SurveyResponse

router = APIRouter(prefix="/api/surveys", tags=["surveys"])


def serialize_liked_most(liked_most: str) -> List[str]:
    """Deserialize liked_most from JSON string to list."""
    try:
        return json.loads(liked_most) if liked_most else []
    except json.JSONDecodeError:
        return []


def deserialize_liked_most(liked_most: List[str]) -> str:
    """Serialize liked_most from list to JSON string."""
    return json.dumps(liked_most)


@router.post("", response_model=SurveyResponse, status_code=status.HTTP_201_CREATED)
def create_survey(survey: SurveyCreate, session: Session = Depends(get_session)):
    """Create a new survey."""
    try:
        # Convert liked_most list to JSON string for storage
        db_survey = Survey(
            **survey.model_dump(exclude={"liked_most"}),
            liked_most=deserialize_liked_most(survey.liked_most)
        )
        session.add(db_survey)
        session.commit()
        session.refresh(db_survey)
        
        # Convert back to response format
        response_data = db_survey.model_dump()
        response_data["liked_most"] = serialize_liked_most(db_survey.liked_most)
        return SurveyResponse(**response_data)
    except Exception as e:
        session.rollback()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Failed to create survey: {str(e)}"
        )


@router.get("", response_model=List[SurveyResponse])
def get_all_surveys(session: Session = Depends(get_session)):
    """Get all surveys."""
    try:
        statement = select(Survey)
        surveys = session.exec(statement).all()
        
        # Convert each survey to response format
        result = []
        for survey in surveys:
            survey_dict = survey.model_dump()
            survey_dict["liked_most"] = serialize_liked_most(survey.liked_most)
            result.append(SurveyResponse(**survey_dict))
        
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch surveys: {str(e)}"
        )


@router.get("/{survey_id}", response_model=SurveyResponse)
def get_survey(survey_id: int, session: Session = Depends(get_session)):
    """Get a single survey by ID."""
    try:
        survey = session.get(Survey, survey_id)
        if not survey:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Survey with id {survey_id} not found"
            )
        
        survey_dict = survey.model_dump()
        survey_dict["liked_most"] = serialize_liked_most(survey.liked_most)
        return SurveyResponse(**survey_dict)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch survey: {str(e)}"
        )


@router.put("/{survey_id}", response_model=SurveyResponse)
def update_survey(
    survey_id: int,
    survey_update: SurveyUpdate,
    session: Session = Depends(get_session)
):
    """Update a survey by ID."""
    try:
        survey = session.get(Survey, survey_id)
        if not survey:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Survey with id {survey_id} not found"
            )
        
        # Update only provided fields
        update_data = survey_update.model_dump(exclude_unset=True)
        
        # Handle liked_most serialization if provided
        if "liked_most" in update_data:
            update_data["liked_most"] = deserialize_liked_most(update_data["liked_most"])
        
        # Update timestamp
        update_data["updated_at"] = datetime.utcnow()
        
        for field, value in update_data.items():
            setattr(survey, field, value)
        
        session.add(survey)
        session.commit()
        session.refresh(survey)
        
        # Convert back to response format
        survey_dict = survey.model_dump()
        survey_dict["liked_most"] = serialize_liked_most(survey.liked_most)
        return SurveyResponse(**survey_dict)
    except HTTPException:
        raise
    except Exception as e:
        session.rollback()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Failed to update survey: {str(e)}"
        )


@router.delete("/{survey_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_survey(survey_id: int, session: Session = Depends(get_session)):
    """Delete a survey by ID."""
    try:
        survey = session.get(Survey, survey_id)
        if not survey:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Survey with id {survey_id} not found"
            )
        
        session.delete(survey)
        session.commit()
        return None
    except HTTPException:
        raise
    except Exception as e:
        session.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to delete survey: {str(e)}"
        )

