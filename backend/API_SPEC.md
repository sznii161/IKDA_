# Bias Detector API Spec

## POST /api/fetch-url/

URL에서 기사 본문을 크롤링하여 텍스트로 반환합니다.

**Request**
```json
{ "url": "https://example.com/article" }
```

**Response (200)**
```json
{ "text": "추출된 기사 본문 텍스트..." }
```

---

## POST /api/analyze/

텍스트의 편향 패턴을 GPT로 분석합니다.

**Request**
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
