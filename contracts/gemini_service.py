from google import genai
from django.conf import settings
import json
import re

client = genai.Client(api_key=settings.GEMINI_API_KEY)


def analyze_contract(text):
    prompt = f"""
    Analyze this contract and return ONLY valid JSON.

    {{
      "overall_summary": "...",
      "risk_score": 0-100 number,
      "risk_factors": ["...", "..."],
      "important_obligations": ["...", "..."],
      "termination_clauses": ["...", "..."],
      "payment_terms": ["...", "..."],
      "keywords": ["...", "..."],
      "observations": "...",
      "recommendations": "..."
    }}

    Contract text:
    {text}
    """

    response = client.models.generate_content(model="gemini-2.5-flash", contents=prompt)

    raw = (response.text or "").strip()

    if not raw:
        raise ValueError("AI returned empty response")

    # 🔥 Remove ```json ... ``` wrappers if present
    cleaned = re.sub(r"^```json\s*|\s*```$", "", raw, flags=re.DOTALL)

    # 🔥 Extract JSON object safely
    match = re.search(r"\{.*\}", cleaned, re.DOTALL)

    if not match:
        raise ValueError("No valid JSON found in AI response")

    json_str = match.group()

    try:
        return json.loads(json_str)
    except json.JSONDecodeError as e:
        raise ValueError(f"Invalid JSON from AI: {e}")
