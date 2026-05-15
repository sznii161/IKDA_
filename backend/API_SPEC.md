# Bias Detector API Spec

## Endpoint

### POST /api/analyze/

경제 기사 또는 보고서 텍스트를 분석하여 편향 패턴을 반환합니다.

**Request Body**
```json
{ "text": "분석할 텍스트 (최대 5000자)" }
```

**Response (200)**
```json
{
  "overall_score": 72,
  "summary": "이 기사는 프레이밍과 감정적 호소가 두드러집니다.",
  "biases": [
    {
      "type": "framing",
      "label": "프레이밍 편향",
      "severity": "high",
      "quote": "경제가 붕괴 직전이라는...",
      "explanation": "부정적 단어 선택으로 독자의 인식을 유도합니다."
    }
  ]
}
```

**Error (400/500)**
```json
{ "error": "오류 메시지" }
```
