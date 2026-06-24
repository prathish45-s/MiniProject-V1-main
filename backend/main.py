from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

from database import engine, Base
from routers import users, food, requests

# Create static dir for images
os.makedirs("uploads", exist_ok=True)

# Create DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Intelligent Food Waste Management API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users.router, prefix="/api/users", tags=["Users"])
app.include_router(food.router, prefix="/api/food", tags=["Food"])
app.include_router(requests.router, prefix="/api/requests", tags=["Requests"])

@app.get("/")
def root():
    return {"message": "Food Waste Management API is running"}
