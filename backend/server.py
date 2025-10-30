# import os
# from fastapi import FastAPI, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel
# from dotenv import load_dotenv
# from openai import OpenAI
# import anthropic
# import google.generativeai as genai

# # Load env
# load_dotenv()

# # Clients / Keys
# openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
# claude_client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

# gemini_model = None
# google_key = os.getenv("GOOGLE_API_KEY")
# if google_key:
#     genai.configure(api_key=google_key)
#     gemini_model = genai.GenerativeModel("gemini-1.5-flash")

# app = FastAPI(title="AI Fact Checker", version="1.0")

# # ✅ Add this
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:3000"],  # frontend allowed
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
#     )

# class ClaimRequest(BaseModel):
#     claim: str
#     provider: str  # "openai" | "anthropic" | "gemini"

# @app.get("/api/")
# def home():
#     return {"message": "AI Fact-Checking API is running 🚀"}

# @app.post("/api/fact-check")
# async def fact_check(data: ClaimRequest):
#     claim = data.claim.strip()
#     provider = data.provider.lower()
#     system_prompt = (
#         "You are a careful fact-checker. "
#         "Give a clear verdict (True/False/Partly/Unverifiable) and 2–3 lines of reasoning."
#     )

#     try:
#         if provider == "openai":
#             resp = openai_client.chat.completions.create(
#                 model="gpt-4o-mini",
#                 messages=[
#                     {"role": "system", "content": system_prompt},
#                     {"role": "user", "content": f"Fact-check this claim: {claim}"}
#                 ],
#                 temperature=0.2
#             )
#             out = resp.choices[0].message.content

#         elif provider == "anthropic":
#             resp = claude_client.messages.create(
#                 model="claude-3-haiku-20240307",
#                 max_tokens=300,
#                 temperature=0.2,
#                 messages=[
#                     {"role": "user", "content": f"{system_prompt}\n\nClaim: {claim}"}
#                 ]
#             )
#             out = resp.content[0].text

#         elif provider == "gemini":
#             if not gemini_model:
#                 raise HTTPException(status_code=500, detail="GOOGLE_API_KEY missing for Gemini.")
#             resp = gemini_model.generate_content(f"{system_prompt}\n\nClaim: {claim}")
#             out = resp.text

#         else:
#             raise HTTPException(status_code=400, detail="Invalid provider. Use 'openai', 'anthropic', or 'gemini'.")

#         return {"claim": claim, "provider": provider, "result": out}

#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"{type(e).__name__}: {e}")
    
    
# # ✅ Add these 2 new endpoints (because frontend unhe call kar raha hai)
# @app.get("/api/fact-checks")
# def get_fact_checks(limit: int = 10):
#     # ab array bhejte hain
#     return []

# @app.get("/api/stats")
# def get_stats():
#     # ab object bhejte hain
#     return {
#         "total_checks": 0,
#         "true": 0,
#         "false": 0,
#         "partly": 0,
#         "unverifiable": 0
#     }







# import os
# from fastapi import FastAPI, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel
# from dotenv import load_dotenv
# from openai import OpenAI
# import anthropic
# import google.generativeai as genai
# from datetime import datetime
# import traceback

# # Load env
# load_dotenv()

# # Clients / Keys
# openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
# claude_client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

# gemini_model = None
# google_key = os.getenv("GOOGLE_API_KEY")
# if google_key:
#     genai.configure(api_key=google_key)
#     gemini_model = genai.GenerativeModel("gemini-1.5-flash")

# app = FastAPI(title="AI Fact Checker", version="1.0")

# # ✅ Allow frontend
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:3000"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# class ClaimRequest(BaseModel):
#     claim: str
#     provider: str  # "openai" | "anthropic" | "gemini"

# # ✅ Root check
# @app.get("/")
# def root():
#     return {"message": "Backend is running ✅"}

# @app.get("/api/")
# def home():
#     return {"message": "AI Fact-Checking API is running 🚀"}

# @app.post("/api/fact-check")
# async def fact_check(data: ClaimRequest):
#     claim = data.claim.strip()
#     provider = data.provider.lower()
#     system_prompt = (
#         "You are a careful fact-checker. "
#         "Give a clear verdict (TRUE/FALSE/PARTIALLY_TRUE/UNVERIFIABLE) "
#         "and explain briefly in 2–3 lines."
#     )

#     try:
#         if provider == "openai":
#             resp = openai_client.chat.completions.create(
#                 model="gpt-4o-mini",
#                 messages=[
#                     {"role": "system", "content": system_prompt},
#                     {"role": "user", "content": f"Fact-check this claim: {claim}"}
#                 ],
#                 temperature=0.2
#             )
#             out = resp.choices[0].message.content

#         elif provider == "anthropic":
#             resp = claude_client.messages.create(
#                 model="claude-3-haiku-20240307",
#                 max_tokens=300,
#                 temperature=0.2,
#                 messages=[
#                     {"role": "user", "content": f"{system_prompt}\n\nClaim: {claim}"}
#                 ]
#             )
#             out = resp.content[0].text

#         elif provider == "gemini":
#             if not gemini_model:
#                 raise HTTPException(status_code=500, detail="GOOGLE_API_KEY missing for Gemini.")
#             resp = gemini_model.generate_content(f"{system_prompt}\n\nClaim: {claim}")
#             # Safe parsing (Gemini SDK sometimes differs)
#             out = getattr(resp, "text", None)
#             if not out and hasattr(resp, "candidates"):
#                 out = resp.candidates[0].content.parts[0].text

#         else:
#             raise HTTPException(status_code=400, detail="Invalid provider. Use 'openai', 'anthropic', or 'gemini'.")

#         # ✅ Normalized response for frontend
#         response = {
#             "claim": claim,
#             "verdict": "UNVERIFIABLE",  # default
#             "confidence_level": "MEDIUM",
#             "accuracy_score": 75,
#             "explanation": str(out),
#             "reasoning": out,
#             "sources": [],
#             "created_at": datetime.utcnow().isoformat()
#         }

#         # verdict nikalne ka chota sa parse
#         verdict_map = {
#             "true": "TRUE",
#             "false": "FALSE",
#             "partly": "PARTIALLY_TRUE",
#             "partially true": "PARTIALLY_TRUE",
#             "partially": "PARTIALLY_TRUE",
#             "unverifiable": "UNVERIFIABLE"
#         }
#         for key, val in verdict_map.items():
#             if key in out.lower():
#                 response["verdict"] = val
#                 break

#         return response

#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"{type(e).__name__}: {e}")


# # # ✅ History & Stats Dummy Endpoints
# # @app.get("/api/fact-checks")
# # def get_fact_checks(limit: int = 10):
# #     return []  # empty safe list

# @app.post("/api/fact-check")
# async def fact_check(data: ClaimRequest):
#     try:
#         claim = data.claim.strip()
#         provider = data.provider.lower()
#         print(f"Claim received: {claim}, Provider: {provider}")  # <-- debug

#         # existing code ...

#     except Exception as e:
#         print(traceback.format_exc())  # <-- full stacktrace in terminal
#         raise HTTPException(status_code=500, detail=f"{type(e).__name__}: {e}")


# @app.get("/api/stats")
# def get_stats():
#     return {
#         "total_checks": 0,
#         "average_accuracy": 0,
#         "verdict_distribution": {}
#     }
# print("🔑 Loaded OpenAI key prefix:", os.getenv("OPENAI_API_KEY")[:8])










import os
from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from openai import OpenAI
import anthropic
import google.generativeai as genai
from datetime import datetime
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from difflib import SequenceMatcher  # ✅ Add this import

# Helper function (must be outside any route)
def filter_relevant_sentences(claim: str, sentences: list[str], threshold: float = 0.4) -> list[str]:
    relevant = []
    for s in sentences:
        similarity = SequenceMatcher(None, claim.lower(), s.lower()).ratio()
        if similarity >= threshold:
            relevant.append(s)
    return relevant

from routes.history_routes import router as history_router

# app = FastAPI()


# Load env
load_dotenv()

# Initialize API clients
openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
claude_client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

gemini_model = None
google_key = os.getenv("GOOGLE_API_KEY")
if google_key:
    genai.configure(api_key=google_key)
    gemini_model = genai.GenerativeModel("gemini-1.5-flash")

# FastAPI app
app = FastAPI(title="AI Fact Checker", version="2.0")


app.include_router(history_router, prefix="/api", tags=["History"])

# CORS (for frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----- Models -----
class ClaimRequest(BaseModel):
    claim: str
    provider: str  # "openai" | "anthropic" | "gemini"

# Load corpus
CORPUS_PATH = os.path.join("data", "corpus.txt")
if os.path.exists(CORPUS_PATH):
    with open(CORPUS_PATH, "r", encoding="utf-8-sig") as f:
        CORPUS = [line.strip() for line in f if line.strip()]
else:
    CORPUS = []

# ----- Root -----
@app.get("/")
def root():
    return {"message": "Backend is running ✅"}

@app.get("/api/")
def home():
    return {"message": "AI Fact-Checking API is active 🚀"}

# ----- Online Fact-Check -----
@app.post("/api/fact-check")
async def fact_check(data: ClaimRequest):
    claim = data.claim.strip()
    provider = data.provider.lower()
    system_prompt = (
        "You are a careful fact-checker. "
        "Give a clear verdict (TRUE/FALSE/PARTIALLY_TRUE/UNVERIFIABLE) "
        "and explain briefly in 2–3 lines."
    )

    try:
        if provider == "openai":
            resp = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": f"Fact-check this claim: {claim}"}
                ],
                temperature=0.2
            )
            out = resp.choices[0].message.content

        elif provider == "anthropic":
            resp = claude_client.messages.create(
                model="claude-3-haiku-20240307",
                max_tokens=300,
                temperature=0.2,
                messages=[
                    {"role": "user", "content": f"{system_prompt}\n\nClaim: {claim}"}
                ]
            )
            out = resp.content[0].text

        elif provider == "gemini":
            if not gemini_model:
                raise HTTPException(status_code=500, detail="GOOGLE_API_KEY missing for Gemini.")
            resp = gemini_model.generate_content(f"{system_prompt}\n\nClaim: {claim}")
            out = getattr(resp, "text", None)
            if not out and hasattr(resp, "candidates"):
                out = resp.candidates[0].content.parts[0].text

        else:
            raise HTTPException(status_code=400, detail="Invalid provider. Use 'openai', 'anthropic', or 'gemini'.")

        verdict_map = {
            "true": "TRUE",
            "false": "FALSE",
            "partly": "PARTIALLY_TRUE",
            "partially true": "PARTIALLY_TRUE",
            "partially": "PARTIALLY_TRUE",
            "unverifiable": "UNVERIFIABLE"
        }

        verdict = "UNVERIFIABLE"
        for key, val in verdict_map.items():
            if key in out.lower():
                verdict = val
                break

        return {
            "claim": claim,
            "verdict": verdict,
            "confidence_level": "MEDIUM",
            "accuracy_score": 80,
            "explanation": out,
            "reasoning": out,
            "sources": [],
            "created_at": datetime.utcnow().isoformat()
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"{type(e).__name__}: {e}")


# # ----- Offline Fact-Check -----
# @app.post("/api/fact-check-offline")
# async def fact_check_offline(data: dict = Body(...)):
#     claim = data.get("claim", "").strip()
#     k = data.get("k", 3)

#     if not claim:
#         raise HTTPException(status_code=400, detail="Claim is required.")

#     if not CORPUS:
#         raise HTTPException(status_code=500, detail="Corpus is empty. Add data/corpus.txt file.")

#     vectorizer = TfidfVectorizer().fit(CORPUS + [claim])
#     vectors = vectorizer.transform(CORPUS + [claim])
#     sim_matrix = cosine_similarity(vectors[-1], vectors[:-1])
#     top_indices = sim_matrix[0].argsort()[-k:][::-1]

#     similar_lines = [CORPUS[i] for i in top_indices if sim_matrix[0][i] > 0.1]

#     if any(claim.lower() in line.lower() for line in similar_lines):
#         verdict = "TRUE"
#     elif similar_lines:
#         verdict = "PARTIALLY_TRUE"
#     else:
#         verdict = "UNVERIFIABLE"

#     # 🧠 Format explanation nicely (smarter filtering)
#     filtered_lines = filter_relevant_sentences(claim, similar_lines)

#     if filtered_lines:
#         explanation = (
#         "Based on corpus analysis, the claim aligns with the following relevant evidence:\n"
#         + "\n".join([f"- {line}" for line in filtered_lines])
#     )
#     else:
#         explanation = "No directly relevant evidence found in the corpus for this claim."


#     return {
#         "claim": claim,
#         "verdict": verdict,
#         "confidence_level": "HIGH" if similar_lines else "LOW",
#         "accuracy_score": 90 if verdict == "TRUE" else 60,
#         "explanation": explanation,   # ✅ now always string
#         "reasoning": explanation,
#         "sources": similar_lines,
#         "created_at": datetime.utcnow().isoformat()
#     }



# ----- Offline Fact-Check -----
@app.post("/api/fact-check-offline")
async def fact_check_offline(data: dict = Body(...)):
    claim = data.get("claim", "").strip()
    k = data.get("k", 3)

    if not claim:
        raise HTTPException(status_code=400, detail="Claim is required.")

    if not CORPUS:
        raise HTTPException(status_code=500, detail="Corpus is empty. Add data/corpus.txt file.")

    vectorizer = TfidfVectorizer().fit(CORPUS + [claim])
    vectors = vectorizer.transform(CORPUS + [claim])
    sim_matrix = cosine_similarity(vectors[-1], vectors[:-1])
    top_indices = sim_matrix[0].argsort()[-k:][::-1]

    similar_lines = [CORPUS[i] for i in top_indices if sim_matrix[0][i] > 0.1]
    top_score = float(max(sim_matrix[0])) if len(sim_matrix[0]) > 0 else 0

    # 🧠 Dynamic verdict logic based on similarity score
    if top_score > 0.75:
        verdict = "TRUE"
    elif top_score > 0.4:
        verdict = "PARTIALLY_TRUE"
    else:
        verdict = "UNVERIFIABLE"

    # 🎯 Dynamic accuracy (convert similarity score to percentage)
    accuracy_score = round(top_score * 100, 2)

    # 🧠 Format explanation
    filtered_lines = filter_relevant_sentences(claim, similar_lines)
    if filtered_lines:
        explanation = (
            "Based on corpus analysis, the claim aligns with the following relevant evidence:\n"
            + "\n".join([f"- {line}" for line in filtered_lines])
        )
    else:
        explanation = "No directly relevant evidence found in the corpus for this claim."

    return {
        "claim": claim,
        "verdict": verdict,
        "confidence_level": "HIGH" if top_score > 0.4 else "LOW",
        "accuracy_score": accuracy_score,
        "explanation": explanation,
        "reasoning": explanation,
        "sources": similar_lines,
        "created_at": datetime.utcnow().isoformat()
    }



# ----- Batch Fact-Check (Online) -----
@app.post("/api/fact-check/batch")
async def batch_fact_check(data: dict = Body(...)):
    claims = data.get("claims", [])
    provider = data.get("provider", "openai").lower()

    if not claims or not isinstance(claims, list):
        raise HTTPException(status_code=400, detail="Claims must be a non-empty list.")

    results = []
    for claim in claims:
        try:
            single_result = await fact_check(ClaimRequest(claim=claim, provider=provider))
            results.append(single_result)
        except Exception as e:
            results.append({
                "claim": claim,
                "verdict": "ERROR",
                "confidence_level": "LOW",
                "accuracy_score": 0,
                "explanation": str(e),
                "reasoning": str(e),
                "sources": [],
                "created_at": datetime.utcnow().isoformat()
            })
    return results


# ----- Batch Fact-Check (Offline) -----
@app.post("/api/fact-check-offline/batch")
async def batch_fact_check_offline(data: dict = Body(...)):
    claims = data.get("claims", [])
    k = data.get("k", 3)

    if not claims or not isinstance(claims, list):
        raise HTTPException(status_code=400, detail="Claims must be a non-empty list.")

    results = []
    for claim in claims:
        try:
            single_result = await fact_check_offline({"claim": claim, "k": k})
            results.append(single_result)
        except Exception as e:
            results.append({
                "claim": claim,
                "verdict": "ERROR",
                "confidence_level": "LOW",
                "accuracy_score": 0,
                "explanation": str(e),
                "reasoning": str(e),
                "sources": [],
                "created_at": datetime.utcnow().isoformat()
            })
    return results


# ----- Recent Fact-Checks (Temporary Mock) -----
@app.get("/api/fact-checks")
def get_recent_fact_checks(limit: int = 10):
    # For now, this just returns a mock list (you can connect to a DB later)
    return [
        {
            "claim": f"Example claim {i+1}",
            "verdict": "TRUE" if i % 2 == 0 else "FALSE",
            "confidence_level": "HIGH" if i % 2 == 0 else "MEDIUM",
            "accuracy_score": 90 if i % 2 == 0 else 70,
            "created_at": datetime.utcnow().isoformat(),
            "explanation": "Sample result — replace with DB results later"
        }
        for i in range(limit)
    ]



# ----- Stats -----
@app.get("/api/stats")
def get_stats():
    return {
        "total_checks": 0,
        "average_accuracy": 0,
        "verdict_distribution": {}
    }


print("🔑 Loaded OpenAI key prefix:", os.getenv("OPENAI_API_KEY")[:8])
















# import os
# import json
# from fastapi import FastAPI, HTTPException, Body
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel
# from dotenv import load_dotenv
# from datetime import datetime
# from typing import List, Dict, Any

# # --- New imports for embeddings / faiss / nli ---
# import numpy as np
# from sentence_transformers import SentenceTransformer
# import faiss
# import torch
# from transformers import AutoTokenizer, AutoModelForSequenceClassification

# # GPT4All free LLM
# from gpt4all import GPT4All

# # Load env
# load_dotenv()

# # Initialize GPT4All (free local model)
# gpt_model = GPT4All("ggml-gpt4all-j-v1.3-groovy")  # will download model if not present

# # FastAPI app
# app = FastAPI(title="AI Fact Checker", version="3.0")

# # CORS
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:3000"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # ----- Models -----
# class ClaimRequest(BaseModel):
#     claim: str

# class VerifyRequest(BaseModel):
#     claim: str
#     top_k: int = 5

# # ----- Corpus and index paths -----
# DATA_DIR = "data"
# os.makedirs(DATA_DIR, exist_ok=True)
# CORPUS_PATH = os.path.join(DATA_DIR, "corpus.txt")
# FAISS_INDEX_PATH = os.path.join(DATA_DIR, "faiss_index.bin")
# META_PATH = os.path.join(DATA_DIR, "faiss_meta.jsonl")

# # Load corpus
# if os.path.exists(CORPUS_PATH):
#     with open(CORPUS_PATH, "r", encoding="utf-8-sig") as f:
#         CORPUS = [line.strip() for line in f if line.strip()]
# else:
#     CORPUS = []

# # ----- Embedding & NLI models -----
# EMB_MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"
# NLI_MODEL_NAME = "roberta-large-mnli"
# DEVICE = "cuda" if torch.cuda.is_available() else "cpu"

# _emb_model = None
# _nli_tokenizer = None
# _nli_model = None
# _faiss_index = None
# _meta = []

# def get_emb_model():
#     global _emb_model
#     if _emb_model is None:
#         _emb_model = SentenceTransformer(EMB_MODEL_NAME)
#     return _emb_model

# def get_nli_model_and_tokenizer():
#     global _nli_tokenizer, _nli_model
#     if _nli_tokenizer is None or _nli_model is None:
#         _nli_tokenizer = AutoTokenizer.from_pretrained(NLI_MODEL_NAME)
#         _nli_model = AutoModelForSequenceClassification.from_pretrained(NLI_MODEL_NAME).to(DEVICE)
#         _nli_model.eval()
#     return _nli_tokenizer, _nli_model

# def load_faiss_index():
#     global _faiss_index, _meta
#     if _faiss_index is not None:
#         return _faiss_index, _meta
#     if not os.path.exists(FAISS_INDEX_PATH) or not os.path.exists(META_PATH):
#         _faiss_index = None
#         _meta = []
#         return None, []
#     try:
#         _faiss_index = faiss.read_index(FAISS_INDEX_PATH)
#         # load meta
#         _meta = []
#         with open(META_PATH, "r", encoding="utf-8") as f:
#             for line in f:
#                 _meta.append(json.loads(line))
#         return _faiss_index, _meta
#     except Exception as e:
#         _faiss_index = None
#         _meta = []
#         return None, []

# def save_faiss_index(index, meta):
#     faiss.write_index(index, FAISS_INDEX_PATH)
#     with open(META_PATH, "w", encoding="utf-8") as f:
#         for m in meta:
#             f.write(json.dumps(m, ensure_ascii=False) + "\n")

# def embed_text(text: str):
#     model = get_emb_model()
#     emb = model.encode([text], convert_to_numpy=True)
#     faiss.normalize_L2(emb)
#     return emb

# # Build FAISS index
# @app.post("/api/build-index")
# def build_index():
#     global CORPUS, _faiss_index, _meta
#     if not CORPUS:
#         raise HTTPException(status_code=400, detail="Corpus is empty. Add data/corpus.txt")
#     model = get_emb_model()
#     texts = CORPUS
#     embeddings = model.encode(texts, show_progress_bar=True, convert_to_numpy=True)
#     faiss.normalize_L2(embeddings)
#     dim = embeddings.shape[1]
#     index = faiss.IndexFlatIP(dim)
#     index.add(embeddings)
#     meta = [{"vector_id": i, "text": t, "source": CORPUS_PATH, "id": f"doc_{i}"} for i, t in enumerate(texts)]
#     save_faiss_index(index, meta)
#     _faiss_index = index
#     _meta = meta
#     return {"message": "FAISS index built", "documents_indexed": len(texts)}

# @app.on_event("startup")
# def startup_load_index():
#     idx, meta = load_faiss_index()
#     if idx:
#         global _faiss_index, _meta
#         _faiss_index = idx
#         _meta = meta

# # ----- Root -----
# @app.get("/")
# def root():
#     return {"message": "Backend is running ✅"}

# @app.get("/api/")
# def home():
#     return {"message": "AI Fact-Checking API is active 🚀"}

# # ----- Online-like fact-check using GPT4All -----
# @app.post("/api/fact-check")
# async def fact_check(data: ClaimRequest):
#     claim = data.claim.strip()
#     system_prompt = (
#         "You are a careful fact-checker. "
#         "Give a clear verdict (TRUE/FALSE/PARTIALLY_TRUE/UNVERIFIABLE) "
#         "and explain briefly in 2–3 lines."
#     )
#     try:
#         response = gpt_model.chat([{"role": "system", "content": system_prompt},
#                                    {"role": "user", "content": f"Fact-check this claim: {claim}"}])
#         out = response

#         verdict_map = {
#             "true": "TRUE",
#             "false": "FALSE",
#             "partly": "PARTIALLY_TRUE",
#             "partially true": "PARTIALLY_TRUE",
#             "partially": "PARTIALLY_TRUE",
#             "unverifiable": "UNVERIFIABLE"
#         }

#         verdict = "UNVERIFIABLE"
#         for key, val in verdict_map.items():
#             if key in out.lower():
#                 verdict = val
#                 break

#         return {
#             "claim": claim,
#             "verdict": verdict,
#             "confidence_level": "MEDIUM",
#             "accuracy_score": 80,
#             "explanation": out,
#             "reasoning": out,
#             "sources": [],
#             "created_at": datetime.utcnow().isoformat()
#         }

#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"{type(e).__name__}: {e}")

# # ----- Offline fact-check using FAISS + NLI -----
# @app.post("/api/fact-check-offline")
# async def fact_check_offline(req: VerifyRequest):
#     claim = req.claim.strip()
#     top_k = req.top_k or 5

#     if not claim:
#         raise HTTPException(status_code=400, detail="Claim is required.")

#     index, meta = load_faiss_index()
#     if index is None or not meta:
#         raise HTTPException(status_code=500, detail="FAISS index not found. Build it first via /api/build-index.")

#     claim_emb = embed_text(claim)
#     D, I = index.search(claim_emb, top_k)
#     hits = []
#     for score, idx in zip(D[0], I[0]):
#         if idx < 0:
#             continue
#         m = meta[idx]
#         hits.append({"vector_id": idx, "id": m.get("id"), "source": m.get("source"), "text": m.get("text"), "sim": float(score)})

#     if not hits:
#         return {
#             "claim": claim,
#             "verdict": "UNVERIFIABLE",
#             "confidence_level": "LOW",
#             "accuracy_score": 50,
#             "explanation": ["No relevant evidence found in corpus."],
#             "reasoning": [],
#             "sources": [],
#             "created_at": datetime.utcnow().isoformat()
#         }

#     tokenizer, nli_model = get_nli_model_and_tokenizer()
#     LABEL_MAPPING = {0: "CONTRADICTION", 1: "NEUTRAL", 2: "ENTAILMENT"}

#     evidences = []
#     entail_scores = []
#     contra_scores = []

#     for h in hits:
#         enc = tokenizer.encode_plus(h["text"], claim, return_tensors="pt", truncation=True, max_length=512)
#         enc = {k: v.to(DEVICE) for k, v in enc.items()}
#         with torch.no_grad():
#             logits = nli_model(**enc).logits
#             probs = torch.softmax(logits, dim=1).cpu().numpy()[0]
#             entail_scores.append(probs[2])
#             contra_scores.append(probs[0])
#         evidences.append(h["text"])

#     avg_entail = float(np.mean(entail_scores))
#     avg_contra = float(np.mean(contra_scores))

#     if avg_entail > 0.7:
#         verdict = "TRUE"
#     elif avg_contra > 0.7:
#         verdict = "FALSE"
#     elif avg_entail > 0.4:
#         verdict = "PARTIALLY_TRUE"
#     else:
#         verdict = "UNVERIFIABLE"

#     return {
#         "claim": claim,
#         "verdict": verdict,
#         "confidence_level": "HIGH" if avg_entail > 0.4 else "LOW",
#         "accuracy_score": int(avg_entail * 100),
#         "explanation": evidences,
#         "reasoning": evidences,
#         "sources": evidences,
#         "created_at": datetime.utcnow().isoformat()
#     }

# # ----- Stats -----
# @app.get("/api/stats")
# def get_stats():
#     return {
#         "total_checks": 0,
#         "average_accuracy": 0,
#         "verdict_distribution": {}
#     }

# print("✅ GPT4All initialized, FAISS offline ready")
