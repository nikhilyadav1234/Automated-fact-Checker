from fastapi import APIRouter, HTTPException
from datetime import datetime
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter(prefix="/api/fact-checks", tags=["Fact Checks"])

# Temporary in-memory DB (we’ll later connect MongoDB)
fact_checks = []

class FactCheckRequest(BaseModel):
    claim: str

class FactCheckBatchRequest(BaseModel):
    claims: List[str]

class FactCheckResponse(BaseModel):
    claim: str
    verdict: str
    confidence: float
    evidence: Optional[List[str]] = []

@router.post("/", response_model=FactCheckResponse)
async def check_fact(req: FactCheckRequest):
    # Simulate LLM result
    result = {
        "claim": req.claim,
        "verdict": "Likely True",
        "confidence": 0.85,
        "evidence": ["Sample evidence from local corpus"],
    }
    fact_checks.append(result)
    return result

@router.get("/")
async def get_fact_checks(limit: int = 10):
    return fact_checks[-limit:]

@router.post("/batch")
async def batch_fact_check(req: FactCheckBatchRequest):
    results = []
    for claim in req.claims:
        results.append({
            "claim": claim,
            "verdict": "Likely False",
            "confidence": 0.73,
            "evidence": ["Offline source data"],
        })
    fact_checks.extend(results)
    return {"results": results}
