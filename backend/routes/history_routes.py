from fastapi import APIRouter, HTTPException
from database import db
from datetime import datetime

router = APIRouter()

@router.post("/save_history")
async def save_history(item: dict):
    """
    Save a fact-check result into MongoDB
    """
    item["created_at"] = datetime.utcnow()
    result = await db.history.insert_one(item)
    if not result.inserted_id:
        raise HTTPException(status_code=500, detail="Failed to save history")
    return {"message": "History saved successfully"}

@router.get("/get_history")
async def get_history():
    """
    Retrieve all history items
    """
    cursor = db.history.find().sort("created_at", -1)
    items = await cursor.to_list(length=None)
    for item in items:
        item["_id"] = str(item["_id"])  # Convert ObjectId to string
    return items
