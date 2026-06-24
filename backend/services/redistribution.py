import math
from datetime import datetime

def calculate_urgency_score(expiry_date: datetime, freshness_score: float, donor_loc: str, ngo_loc: str) -> float:
    """
    Computes an Urgency Score for a food item.
    Lower score means higher urgency/priority.
    
    Formula components:
    w1(expiry): Closer to expiry = lower score = higher urgency
    w2(freshness): Lower freshness = lower score = higher urgency
    w3(distance): (Simplified) If same location, bonus lower score.
    """
    now = datetime.utcnow()
    hours_to_expiry_td = expiry_date - now
    # If expired, we still compute but very negative
    hours_to_expiry = hours_to_expiry_td.total_seconds() / 3600.0
    
    w1 = 1.0   # Weight for hours
    w2 = 0.5   # Weight for freshness (0-100)
    w3 = 5.0   # Penalty for different locations
    
    # Distance logic: just string match for prototype speed. 
    # Real app uses lat/long haversine distance.
    distance_penalty = 0.0 if donor_loc.lower().strip() == ngo_loc.lower().strip() else w3
    
    # Base calculation: 
    # Items expiring quickly (e.g., 2 hours) -> score += 2
    # Items with low freshness (e.g., 40) -> score += 20
    score = (hours_to_expiry * w1) + (freshness_score * w2) + distance_penalty
    
    return round(score, 2)
