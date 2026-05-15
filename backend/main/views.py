import json
import os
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


@csrf_exempt
@require_http_methods(["POST", "OPTIONS"])
def analyze_bias(request):
    if request.method == "OPTIONS":
        r = JsonResponse({})
        r["Access-Control-Allow-Origin"] = "*"
        r["Access-Control-Allow-Headers"] = "Content-Type"
        r["Access-Control-Allow-Methods"] = "POST, OPTIONS"
        return r

    try:
        body = json.loads(request.body)
        text = body.get("text", "").strip()
    except Exception:
        return JsonResponse({"error": "올바른 JSON 형식이 아닙니다."}, status=400)

    if not text:
        return JsonResponse({"error": "분석할 텍스트를 입력해주세요."}, status=400)
    if len(text) > 5000:
        return JsonResponse({"error": "텍스트는 5000자 이내로 입력해주세요."}, status=400)

    api_key = os.environ.get("OPENAI_API_KEY", "")
    if not api_key:
        return JsonResponse({"error": "OPENAI_API_KEY가 설정되지 않았습니다."}, status=500)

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
        return JsonResponse({"error": f"AI 분석 중 오류 발생: {str(e)}"}, status=500)
