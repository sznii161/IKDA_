import json
import uuid
import openai

from django.http import JsonResponse
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny

openai.api_key = "YOUR_OPENAI_API_KEY"

QUIZ_DATA = {
    "1": {
        "id": 1,
        "category": "framing",
        "category_label": "프레이밍",
        "difficulty": "medium",
        "source": "한국은행 블로그 (2025.12)",
        "title": "한국은행의 환율 해명",
        "content": "한국은행은 2025년 12월 보고서에서 '미국은 2022~2024년 M2 통화량을 15개월간 감소시켰고, 한국은 같은 기간 기준금리를 4차례 인하하며 통화량 증가율을 유지했다'고 밝혔다. 결론부에서는 '환율 상승의 원인을 유동성으로 보는 것은 과도한 해석'이라고 일괄 처리했다.",
        "question": "이 보고서에서 의심할 수 있는 편향은 무엇인가요?",
        "options": [
            { "id": "A", "text": "미국과 한국의 통화량을 동일 기준으로 비교하지 않았다" },
            { "id": "B", "text": "환율 상승 원인 중 일부 경로(자본 유출 → 해외증권투자)를 검토하지 않았다" },
            { "id": "C", "text": "통계 수치 자체가 조작되었다" },
            { "id": "D", "text": "보고서의 결론이 데이터와 일치한다" }
        ],
        "correct_answer": "B",
        "base_explanation": "한국은행은 (통화량→물가→환율)과 (금리차→환율) 경로만 부정했습니다. 그러나 수량적 통화 스탠스 격차가 자본 유출 동기를 강화해 해외증권투자 급증으로 이어졌을 가능성은 검토하지 않았습니다.",
        "real_case": "한국은행이 인정한 해외증권투자 1,171억 달러의 원인 분석에 공백 존재",
        "academic_reference": "Tversky & Kahneman (1974)",
        "hint": "한국은행이 검토한 경로와 검토하지 않은 경로를 구분해보세요",
        "xp_reward": 30
    },

    "2": {
        "id": 2,
        "category": "cherry_picking",
        "category_label": "체리피킹",
        "difficulty": "hard",
        "source": "한국은행 블로그 (2025.12)",
        "title": "통화량 그래프의 빠진 비교군",
        "content": "한국은행은 '신 M2 기준 통화량 증가율이 과거 평균 추세를 따르고 있다'는 그래프를 제시했다. 이 그래프는 한국의 M2 증가율 추이만 보여준다.",
        "question": "이 그래프에서 핵심적으로 빠진 정보는 무엇인가요?",
        "options": [
            { "id": "A", "text": "그래프의 Y축 범위가 왜곡되었다" },
            { "id": "B", "text": "증가율만 보여주고 절대적인 통화량 수준을 비교하지 않았다" },
            { "id": "C", "text": "코로나 이전 데이터가 포함되지 않았다" },
            { "id": "D", "text": "월별 데이터 대신 분기별 데이터를 사용했다" }
        ],
        "correct_answer": "B",
        "base_explanation": "증가율과 절대량은 완전히 다른 이야기입니다. 증가율만 제시하면 실제 자금 규모 차이를 숨길 수 있습니다.",
        "real_case": "미국 M2/GDP vs 한국 M2/GDP 약 2배 차이",
        "academic_reference": "Cherry Picking",
        "hint": "그래프에 있는 것보다 없는 것에 집중해보세요",
        "xp_reward": 40
    },

    "3": {
        "id": 3,
        "category": "anchoring",
        "category_label": "앵커링",
        "difficulty": "easy",
        "source": "미국 노동부 고용지표 수정 발표",
        "title": "91만 개 사라진 일자리",
        "content": "미국 노동부는 2024년 고용 지표를 발표할 때마다 초기 수치를 제시했다. 이후 연간 수정 발표에서 신규 일자리가 91만 1,000개 하향 수정된 것으로 확인됐다.",
        "question": "초기 발표치를 기준으로 투자 결정을 내린 투자자가 빠진 편향은?",
        "options": [
            { "id": "A", "text": "프레이밍 — 언론이 긍정적으로 보도해서" },
            { "id": "B", "text": "앵커링 — 처음 접한 수치를 기준점으로 삼아 수정치를 충분히 반영하지 못함" },
            { "id": "C", "text": "표본 편향 — 조사 대상이 편향되었다" },
            { "id": "D", "text": "생존자 편향 — 성공한 투자자만 보도되었다" }
        ],
        "correct_answer": "B",
        "base_explanation": "처음 본 숫자가 머릿속 기준점이 되어 이후 수정 정보를 충분히 반영하지 못하는 현상입니다.",
        "real_case": "2024년 미국 신규 일자리 91만 개 하향 수정",
        "academic_reference": "Campbell & Sharpe (2009)",
        "hint": "왜 투자자들은 나중에 수정된 수치보다 처음 본 수치에 더 크게 반응했을까요?",
        "xp_reward": 20
    }
}

SESSIONS = {}


def generate_ai_explanation(quiz_id, user_choice_idx, is_correct):
    quiz = QUIZ_DATA.get(str(quiz_id))
    if not quiz:
        return "해설을 불러올 수 없습니다."

    try:
        selected_choice = quiz["options"][user_choice_idx]["text"]
    except:
        selected_choice = "선택지 확인 불가"

    system_prompt = (
        "너는 경제 데이터 리터러시 전문가야. "
        "사용자의 선택을 바탕으로 왜 이 사례가 편향인지 설명해줘. "
        "200자 이내로 간결하게 작성해."
    )

    user_content = (
        f"사례 제목: {quiz['title']}\n"
        f"사용자 선택: {selected_choice}\n"
        f"정답 여부: {'정답' if is_correct else '오답'}\n"
        f"기본 해설: {quiz['base_explanation']}"
    )

    try:
        response = openai.ChatCompletion.create(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_content}
            ],
            temperature=0.7,
            max_tokens=200
        )
        return response.choices[0].message.content
    except:
        return quiz["base_explanation"]


@api_view(['GET'])
@permission_classes([AllowAny])
def quiz_list(request):
    quizzes = []
    for quiz in QUIZ_DATA.values():
        quizzes.append({
            "id": str(quiz["id"]),
            "title": quiz["title"],
            "difficulty": quiz["difficulty"],
            "reward_xp": quiz["xp_reward"],  # QuizListPage.tsx의 quiz.reward_xp와 매칭
            "category_label": quiz["category_label"]
        })
    return JsonResponse(quizzes, safe=False)


@api_view(['POST'])
@permission_classes([AllowAny])
def start_quiz(request, quiz_id):
    quiz = QUIZ_DATA.get(str(quiz_id))
    if not quiz:
        return JsonResponse(
            {"success": False, "error": "QUIZ_NOT_FOUND"},
            status=404
        )

    session_id = str(uuid.uuid4())
    SESSIONS[session_id] = {
        "quiz_id": quiz_id,
        "total_xp": 0,
        "hint_used": False
    }

    return JsonResponse({
        "session_id": session_id,
        "quiz_title": quiz["title"],
        "first_question": {
            "id": quiz["id"],
            "index": 1,
            "text": f"{quiz['content']}\n\n{quiz['question']}",
            "choices": [option["text"] for option in quiz["options"]]
        }
    })


@api_view(['POST'])
@permission_classes([AllowAny])
def submit_answer(request, session_id):
    session = SESSIONS.get(session_id)
    if not session:
        return JsonResponse(
            {"success": False, "error": "SESSION_NOT_FOUND"},
            status=404
        )

    data = json.loads(request.body)
    quiz_id = session["quiz_id"]
    
    # 프론트엔드(QuizPlayPage.tsx)에서 보낸 choice_index를 받도록 수정
    user_choice = data.get("choice_index")
    if user_choice is None:
        return JsonResponse(
            {"success": False, "error": "BAD_REQUEST_MISSING_CHOICE"},
            status=400
        )

    quiz = QUIZ_DATA.get(str(quiz_id))
    correct_index = next(
        i for i, option in enumerate(quiz["options"])
        if option["id"] == quiz["correct_answer"]
    )

    is_correct = user_choice == correct_index
    xp_earned = quiz["xp_reward"] if is_correct else 0

    if session.get("hint_used"):
        xp_earned = max(0, xp_earned - 10)

    session["total_xp"] += xp_earned
    explanation = generate_ai_explanation(quiz_id, user_choice, is_correct)

    return JsonResponse({
        "correct": is_correct,
        "xp_earned": xp_earned,
        "explanation": explanation,
        "finished": True
    })


@api_view(['POST'])
@permission_classes([AllowAny])
def get_hint(request, session_id):
    session = SESSIONS.get(session_id)
    if not session:
        return JsonResponse(
            {"success": False, "error": "SESSION_NOT_FOUND"},
            status=404
        )

    session["hint_used"] = True
    quiz = QUIZ_DATA.get(str(session["quiz_id"]))

    return JsonResponse({
        "hint": quiz["hint"],
        "hint_xp_penalty": -10
    })


@api_view(['POST'])
@permission_classes([AllowAny])
def complete_quiz(request, session_id):
    session = SESSIONS.get(session_id)
    if not session:
        return JsonResponse(
            {"success": False, "error": "SESSION_NOT_FOUND"},
            status=404
        )

    return JsonResponse({
        "success": True,
        "total_xp": session["total_xp"]
    })