import json
import os
import requests
from bs4 import BeautifulSoup
from django.conf import settings
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from openai import OpenAI

SYSTEM_PROMPT = (
    "당신은 경제 기사 및 공공기관 보고서의 편향을 분석하는 전문가입니다. "
    "사용자가 제공한 텍스트에서 다음 편향 유형을 탐지하고 JSON 형식으로만 반환하세요. "
    "편향 유형: framing(프레이밍 편향), cherry_picking(체리피킹), anchoring(앵커링), "
    "emotional_appeal(감정적 호소), confirmation_bias(확증 편향), exaggeration(과장/축소). "
    "반드시 아래 JSON 구조로만 응답하세요: "
    '{"overall_score": 0~100, "summary": "전체 요약 2-3문장", '
    '"biases": [{"type": "bias_type", "label": "한글 유형명", '
    '"severity": "low|medium|high", "quote": "원문 발췌", "explanation": "설명"}]}'
)

def _cors_ok():
    r = JsonResponse({})
    r["Access-Control-Allow-Origin"] = "*"
    r["Access-Control-Allow-Headers"] = "Content-Type"
    r["Access-Control-Allow-Methods"] = "POST, OPTIONS"
    return r

def _resolve_api_key(body: dict) -> str:
    """
    우선순위: 1) 서버 환경변수  2) 요청 body의 api_key
    → 서버에 키가 있으면 클라이언트 키는 무시 (보안 우선)
    → 서버에 키가 없으면 사용자가 입력한 키 사용
    """
    server_key = getattr(settings, 'OPENAI_API_KEY', '') or os.environ.get('OPENAI_API_KEY', '')
    if server_key:
        return server_key
    return body.get('api_key', '').strip()

@csrf_exempt
@require_http_methods(["POST", "OPTIONS"])
def fetch_url_text(request):
    if request.method == "OPTIONS":
        return _cors_ok()
    try:
        body = json.loads(request.body)
        url = body.get("url", "").strip()
    except Exception:
        return JsonResponse({"error": "올바른 JSON 형식이 아닙니다."}, status=400)
    if not url:
        return JsonResponse({"error": "URL을 입력해주세요."}, status=400)
    try:
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
            "Accept-Language": "ko-KR,ko;q=0.9",
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        }
        res = requests.get(url, headers=headers, timeout=10)
        res.raise_for_status()
        soup = BeautifulSoup(res.text, "html.parser")
        for tag in soup(["script", "style", "nav", "header", "footer", "aside", "iframe"]):
            tag.decompose()
        article = soup.find("article")
        paragraphs = (article or soup).find_all("p")
        text = "\n".join(p.get_text(strip=True) for p in paragraphs if len(p.get_text(strip=True)) > 20)
        if not text:
            text = soup.get_text(separator="\n", strip=True)
        return JsonResponse({"text": text[:5000]})
    except requests.exceptions.Timeout:
        return JsonResponse({"error": "URL 요청 시간이 초과됐습니다."}, status=400)
    except requests.exceptions.RequestException as e:
        return JsonResponse({"error": f"URL에서 내용을 가져올 수 없습니다: {str(e)}"}, status=400)

@csrf_exempt
@require_http_methods(["POST", "OPTIONS"])
def analyze_bias(request):
    if request.method == "OPTIONS":
        return _cors_ok()
    try:
        body = json.loads(request.body)
        text = body.get("text", "").strip()
    except Exception:
        return JsonResponse({"error": "올바른 JSON 형식이 아닙니다."}, status=400)

    if not text:
        return JsonResponse({"error": "분석할 텍스트를 입력해주세요."}, status=400)
    if len(text) > 5000:
        return JsonResponse({"error": "텍스트는 5000자 이내로 입력해주세요."}, status=400)

    api_key = _resolve_api_key(body)
    if not api_key:
        return JsonResponse({"error": "API 키가 없습니다. 설정 페이지에서 OpenAI API 키를 입력해주세요."}, status=401)

    try:
        client = OpenAI(api_key=api_key)
        completion = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": f"다음 텍스트를 분석해주세요:\n\n{text}"},
            ],
            response_format={"type": "json_object"},
            temperature=0.3,
        )
        result = json.loads(completion.choices[0].message.content)
        return JsonResponse(result)
    except Exception as e:
        err = str(e)
        if "Incorrect API key" in err or "invalid_api_key" in err:
            return JsonResponse({"error": "API 키가 올바르지 않습니다. 설정 페이지에서 키를 확인해주세요."}, status=401)
        return JsonResponse({"error": f"AI 분석 중 오류 발생: {err}"}, status=500)
