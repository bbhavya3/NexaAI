from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from backend.services.ai_service import ask_gemini


router = APIRouter()


class ChatRequest(BaseModel):
    prompt: str


@router.post("/ask")
def ask_ai(request: ChatRequest):
    try:
        answer = ask_gemini(request.prompt)

        return {
            "success": True,
            "answer": answer
        }

    except Exception as e:
        print(f"Gemini Error: {type(e).__name__}: {e}")

        raise HTTPException(
            status_code=500,
            detail="AI service is temporarily unavailable."
        )