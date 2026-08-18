from google import genai

from backend.utils.config import GEMINI_API_KEY


if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY is missing")


client = genai.Client(
    api_key=GEMINI_API_KEY,
    http_options={
        "timeout": 120000
    }
)


def ask_gemini_stream(prompt: str):
    response_stream = client.models.generate_content_stream(
        model="gemini-3.6-flash",
        contents=prompt
    )

    for chunk in response_stream:
        if chunk.text:
            yield chunk.text