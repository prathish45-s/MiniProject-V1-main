import os
import shutil
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
import models, auth, database
from ai.cv_model import calculate_freshness

router = APIRouter()

@router.post("/")
def add_food_item(
    name: str = Form(...),
    quantity: str = Form(...),
    expiry_date: datetime = Form(...),
    location: str = Form(...),
    image: UploadFile = File(None),
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(auth.require_role(["donor", "admin"]))
):
    image_url = None
    freshness_score = 75.0
    
    if image:
        # Save image locally
        os.makedirs("uploads", exist_ok=True)
        file_location = f"uploads/{image.filename}"
        with open(file_location, "wb+") as file_object:
            shutil.copyfileobj(image.file, file_object)
        
        image_url = f"/{file_location}"
        
        # Calculate freshness based on uploaded image
        freshness_score = calculate_freshness(file_location)
        
    new_food = models.FoodItem(
        name=name,
        quantity=quantity,
        expiry_date=expiry_date,
        location=location,
        freshness_score=freshness_score,
        image_url=image_url,
        donor_id=current_user.id
    )
    db.add(new_food)
    db.commit()
    db.refresh(new_food)
    return new_food

@router.get("/")
def get_food_items(db: Session = Depends(database.get_db)):
    # Sorts the items dynamically or just returns all
    # For a real system we would sort based on Urgency score here as well for NGOs to see.
    foods = db.query(models.FoodItem).all()
    return foods
