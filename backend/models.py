from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Enum
from sqlalchemy.orm import relationship
import enum
import datetime
from database import Base

class UserRole(str, enum.Enum):
    admin = "admin"
    donor = "donor"
    ngo = "ngo"

class RequestStatus(str, enum.Enum):
    pending = "pending"
    fulfilled = "fulfilled"
    declined = "declined"

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    password = Column(String)
    role = Column(String) # Admin, Donor, NGO
    location = Column(String)

    foods = relationship("FoodItem", back_populates="donor")
    requests = relationship("Request", back_populates="ngo")

class FoodItem(Base):
    __tablename__ = "food_items"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    quantity = Column(String)
    expiry_date = Column(DateTime)
    freshness_score = Column(Float, default=75.0)
    image_url = Column(String, nullable=True)
    location = Column(String)
    donor_id = Column(Integer, ForeignKey("users.id"))

    donor = relationship("User", back_populates="foods")
    requests = relationship("Request", back_populates="food")

class Request(Base):
    __tablename__ = "requests"

    id = Column(Integer, primary_key=True, index=True)
    food_id = Column(Integer, ForeignKey("food_items.id"))
    ngo_id = Column(Integer, ForeignKey("users.id"))
    status = Column(String, default="pending")
    urgency_score = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    food = relationship("FoodItem", back_populates="requests")
    ngo = relationship("User", back_populates="requests")
