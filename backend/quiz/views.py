import json
import uuid
import openai  # pip install openai
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.views.decorators.csrf import csrf_exempt
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny

# OpenAI 설정 (실제 배포 시 환경변수 처리)
openai.api_key = "YOUR_OPENAI_API_KEY"

# [업로드된 퀴즈 컨텐츠.txt 기반 데이터 세팅]
QUIZ_DATA = {
    "1": {
        "id": 1,
        "title": "한국은행의 환율 해명",
        "content": "미국은 2022~2024년 M2 통화량을 15개월간 감소시켰고, 한국은 같은 기간 기준금리를 4차례 인하하며 통화량 증가율을 유지했다...",
        "question": "이 보고서에서 의심할 수 있는 편향은 무엇인가요?",
        "options": ["A", "B", "C", "D"],
        "choices": [
            "미국과 한국의 통화량을 동일 기준으로 비교하지 않았다",
            "환율 상승 원인 중 일부 경로(자본 유출 → 해외증권투자)를 검토하지 않았다",
            "통계 수치 자체가 조작되었다",
            "보고서의 결론이 데이터와 일치한다"
        ],
        "correct_answer_idx": 1, # B
        "base_context": "환율 상승 원인 중 일부 경로(자본 유출)를 검토하지 않은 체리피킹 사례임."
    },
    "2": {
        "id": 2,
        "title": "유동성 파티는 끝났는가?",
        "content": "한국은행은 M2 통화량 증가율이 과거 평균 수준 내에 있어 유동성 공급이 과도하지 않다고 설명함.",
        "question": "이 설명에서 놓치고 있는 리터러시 포인트는?",
        "options": ["A", "B", "C"],
        "choices": [
            "증가율이 아닌 통화 절대량을 간과함",
            "금리 인상 효과가 즉각적이라고 가정함",
            "데이터 자체가 신뢰할 수 없음"
        ],
        "correct_answer_idx": 0, # A
        "base_context": "증가율(Percent)만 보여주고 절대량(Amount)을 숨긴 통계적 왜곡 사례임."
    }
}

SESSIONS = {}

def generate_ai_explanation(quiz_id, user_choice_idx, is_correct):
    quiz = QUIZ_DATA.get(str(quiz_id))
    
    system_prompt = (
        "너는 경제 데이터 리터러시 전문가야. 사용자가 선택한 답안을 분석해서 "
        "왜 이 뉴스나 보고서가 데이터 편향을 가지고 있는지 설명해줘. "
        "반드시 '왜 편향인가요?'로 시작하고, 200자 이내로 논리적으로 작성해."
    )
    
    user_content = (
        f"사례 제목: {quiz['title']}\n"
        f"본문 내용: {quiz['content']}\n"
        f"사용자 선택: {quiz['choices'][user_choice_idx]}\n"
        f"정답 여부: {'정답' if is_correct else '오답'}\n"
        f"핵심 맥락: {quiz['base_context']}"
    )

    try:
        response = openai.ChatCompletion.create(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_content}
            ],
            temperature=0.7,
            max_tokens=300
        )
        return response.choices[0].message.content
    except:
        return "데이터 분석 중 오류가 발생했지만, 이 사례는 특정 통화 경로를 의도적으로 누락시킨 체리피킹 편향을 보여줍니다."

# [API Views]

@api_view(['POST'])
@permission_classes([AllowAny])
def start_quiz(request, quiz_id):
    quiz = QUIZ_DATA.get(str(quiz_id))
    if not quiz:
        return JsonResponse({"success": False, "error": "QUIZ_NOT_FOUND"}, status=404)

    session_id = str(uuid.uuid4())
    SESSIONS[session_id] = {
        "quiz_id": quiz_id,
        "total_xp": 0,
        "hint_used": False
    }

    return JsonResponse({
        "success": True,
        "data": {
            "session_id": session_id,
            "quiz_title": quiz["title"],
            "first_question": {
                "id": quiz["id"],
                "text": quiz["content"] + "\n\n" + quiz["question"],
                "choices": quiz["choices"]
            }
        }
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def submit_answer(request, session_id):
    session = SESSIONS.get(session_id)
    data = json.loads(request.body)
    quiz_id = session["quiz_id"]
    user_choice = data.get('answer_index')
    
    quiz = QUIZ_DATA.get(str(quiz_id))
    is_correct = (user_choice == quiz["correct_answer_idx"])
    
    # XP 계산 (기본 50, 힌트 사용 시 -10)
    xp_earned = 50 if is_correct else 0
    if session.get("hint_used"):
        xp_earned = max(0, xp_earned - 10)
    
    session["total_xp"] += xp_earned

    # GPT-4o 실시간 해설 생성
    explanation = generate_ai_explanation(quiz_id, user_choice, is_correct)

    return JsonResponse({
        "success": True,
        "data": {
            "correct": is_correct,
            "xp_earned": xp_earned,
            "explanation": explanation,
            "finished": True
        }
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def get_hint(request, session_id):
    session = SESSIONS.get(session_id)
    session["hint_used"] = True
    
    quiz = QUIZ_DATA.get(str(session["quiz_id"]))

    hint_text = "그래프에 있는 것보다 '없는 것'에 집중해보세요. 비교군이 있어야 할 자리가 비어있지 않나요?"
    
    return JsonResponse({
        "success": True,
        "data": {
            "hint": hint_text,
            "hint_xp_penalty": -10
        }
    })