import cv2
import numpy as np
import os

def calculate_freshness(image_path: str) -> float:
    """
    Reads an image via OpenCV and performs a simulated freshness detection.
    This prototype analyzes color distribution (e.g., green/yellow = fresh, brown/black = spoiled).
    Returns a score from 0.0 (Spoiled) to 100.0 (Fresh).
    """
    if not image_path or not os.path.exists(image_path):
        return 75.0 # Default if no image is uploaded
        
    img = cv2.imread(image_path)
    if img is None:
        return 75.0
    
    # Convert image to HSV
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    
    # Brown / Dark patches typical for spoilage
    lower_brown = np.array([10, 20, 20])
    upper_brown = np.array([20, 255, 200])
    
    mask_brown = cv2.inRange(hsv, lower_brown, upper_brown)
    
    total_pixels = img.shape[0] * img.shape[1]
    spoilage_pixels = cv2.countNonZero(mask_brown)
    
    spoilage_ratio = spoilage_pixels / total_pixels
    
    # Compute score (100% fresh - % spoiled * penalty multiplier)
    freshness_score = max(0.0, 100.0 - (spoilage_ratio * 100.0 * 5.0))
    
    return round(freshness_score, 2)
