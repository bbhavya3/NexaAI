from fastapi import APIRouter, HTTPException, UploadFile, File
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from backend.services.ai_service import ask_gemini_stream
from backend.services.pdf_service import extract_text_from_pdf


router = APIRouter()


class ChatRequest(BaseModel):
    prompt: str


def stream_response(prompt: str):
    try:
        for chunk in ask_gemini_stream(prompt):
            yield chunk

    except Exception as e:
        print(f"Gemini Streaming Error: {type(e).__name__}: {e}")
        yield "\n\n[Unable to complete the response.]"


@router.post("/ask")
def ask_ai(request: ChatRequest):
    if not request.prompt.strip():
        raise HTTPException(
            status_code=400,
            detail="Prompt cannot be empty."
        )

    return StreamingResponse(
        stream_response(request.prompt),
        media_type="text/plain",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
            "Connection": "keep-alive",
        },
    )


@router.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(
            status_code=400,
            detail="No file selected."
        )

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are supported."
        )

    try:
        pdf_bytes = await file.read()

        if not pdf_bytes:
            raise HTTPException(
                status_code=400,
                detail="The uploaded PDF is empty."
            )

        text = extract_text_from_pdf(pdf_bytes)

        if not text:
            raise HTTPException(
                status_code=400,
                detail="No readable text was found in the PDF."
            )

        return {
            "success": True,
            "filename": file.filename,
            "text": text,
        }

    except HTTPException:
        raise

    except Exception as e:
        print(f"PDF Error: {type(e).__name__}: {e}")

        raise HTTPException(
            status_code=500,
            detail="Unable to process the PDF."
        )