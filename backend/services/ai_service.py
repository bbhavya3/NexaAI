from google import genai

from backend.utils.config import GEMINI_API_KEY


if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY is missing")


client = genai.Client(
    api_key=GEMINI_API_KEY,
    http_options={
        "timeout": 30000
    }
)


def ask_gemini(prompt: str) -> str:
    response = client.models.generate_content(
        model="gemini-3.6-flash",
        contents=prompt
    )

    return response.text