from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
from pydantic import BaseModel
import models, auth, database
from services.redistribution import calculate_urgency_score

router = APIRouter()

class RequestCreate(BaseModel):
    food_id: int

@router.post("/")
def create_request(
    req: RequestCreate, 
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(auth.require_role(["ngo", "admin"]))
):
    food = db.query(models.FoodItem).filter(models.FoodItem.id == req.food_id).first()
    if not food:
        raise HTTPException(status_code=404, detail="Food item not found")
        
    # Calculate Priority/Urgency Score
    score = calculate_urgency_score(
        food.expiry_date, 
        food.freshness_score, 
        food.location, 
        current_user.location
    )
    
    new_request = models.Request(
        food_id=food.id,
        ngo_id=current_user.id,
        status="pending",
        urgency_score=score
    )
    db.add(new_request)
    db.commit()
    db.refresh(new_request)
    return new_request

@router.get("/")
def get_requests(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    # Ensure they are sorted by urgency score ascending (lower is more urgent)
    if current_user.role == "admin":
        return db.query(models.Request).order_by(models.Request.urgency_score.asc()).all()
    # NGO gets their own requests
    return db.query(models.Request).filter(models.Request.ngo_id == current_user.id).order_by(models.Request.urgency_score.asc()).all()

@router.put("/{request_id}/status")
def update_status(
    request_id: int, 
    status: str, # "fulfilled" or "declined"
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(auth.require_role(["admin"]))
):
    req = db.query(models.Request).filter(models.Request.id == request_id).first()
    if not req:
        raise HTTPException(status_code=404, detail="Request not found")
        
    req.status = status
    db.commit()
    db.refresh(req)
    return req
