from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.views.decorators.csrf import csrf_exempt
import json, uuid

QUIZZES = {
    "q1": {
        "id": "q1",
        "title": "한국은행의 환율 해명",
        "category": "framing",
        "category_label": "프레이밍",
        "difficulty": "medium",
        "xp_reward": 90,
        "questions": [
            {
                "id": "q1_1", "index": 0,
                "text": "한국은행은 2025년 12월 보고서에서 '미국은 2022~2024년 M2 통화량을 15개월간 감소시켰고, 한국은 같은 기간 기준금리를 4차례 인하하며 통화량 증가율을 유지했다'고 밝혔다. 결론부에서는 '환율 상승의 원인을 유동성으로 보는 것은 과도한 해석'이라고 일괄 처리했다. 이 보고서에서 의심할 수 있는 편향은 무엇인가요?",
                "choices": [
                    "미국과 한국의 통화량을 동일 기준으로 비교하지 않았다",
                    "환율 상승 원인 중 일부 경로(자본 유출 → 해외증권투자)를 검토하지 않았다",
                    "통계 수치 자체가 조작되었다",
                    "보고서의 결론이 데이터와 일치한다"
                ],
                "answer_index": 1,
                "xp_reward": 30,
                "hint": "한국은행이 '검토했다'고 말한 경로와 '검토하지 않은' 경로를 구분해보세요",
                "base_explanation": "한국은행은 (통화량→물가→환율)과 (금리차→환율) 경로만 부정했습니다. 그러나 수량적 통화 스탠스 격차가 자본 유출 동기를 강화해 해외증권투자 급증으로 이어졌을 가능성은 아예 검토하지 않았어요. 자신에게 불리한 해석 가능성을 다루지 않은 것이 프레이밍의 핵심입니다."
            }
        ]
    },
    "q2": {
        "id": "q2",
        "title": "통화량 그래프의 빠진 비교군",
        "category": "cherry_picking",
        "category_label": "체리피킹",
        "difficulty": "hard",
        "xp_reward": 120,
        "questions": [
            {
                "id": "q2_1", "index": 0,
                "text": "한국은행은 '신 M2 기준 통화량 증가율이 과거 평균 추세를 따르고 있다'는 그래프를 제시했다. 이 그래프는 한국의 M2 증가율 추이만 보여준다. 같은 시기 미국과 한국의 M2/GDP 비율을 비교하면 2025년 3분기 기준 약 2배 차이가 난다. 이 그래프에서 핵심적으로 빠진 정보는 무엇인가요?",
                "choices": [
                    "그래프의 Y축 범위가 왜곡되었다",
                    "증가율(추세)만 보여주고 절대적인 통화량 수준(미국 대비)을 비교하지 않았다",
                    "코로나 이전 데이터가 포함되지 않았다",
                    "월별 데이터 대신 분기별 데이터를 사용했다"
                ],
                "answer_index": 1,
                "xp_reward": 40,
                "hint": "그래프에 있는 것보다 '없는 것'에 집중해보세요. 비교군이 있어야 할 자리가 비어있지 않나요?",
                "base_explanation": "'얼마나 늘고 있는지(증가율)'와 '얼마나 쌓여 있는지(절대량)'는 완전히 다른 이야기예요. 한국은행은 증가율이 평균 수준이라는 점만 보여줬지만, 시장이 공포에 빠진 이유는 특정 자산으로 돈이 몰리는 쏠림 현상 때문이었어요."
            }
        ]
    },
    "q3": {
        "id": "q3",
        "title": "91만 개 사라진 일자리",
        "category": "anchoring",
        "category_label": "앵커링",
        "difficulty": "easy",
        "xp_reward": 60,
        "questions": [
            {
                "id": "q3_1", "index": 0,
                "text": "미국 노동부는 2024년 고용 지표를 발표할 때마다 초기 수치를 제시했다. 이후 연간 수정 발표에서 신규 일자리가 91만 1,000개 하향 수정된 것으로 확인됐다. 초기 발표 당시 뉴욕 증시는 긍정적으로 반응했고, 많은 개인투자자가 이를 기반으로 투자 결정을 내렸다. 초기 발표치를 기준으로 투자 결정을 내린 투자자가 빠진 편향은?",
                "choices": [
                    "프레이밍 — 언론이 긍정적으로 보도해서",
                    "앵커링 — 처음 접한 수치를 기준점으로 삼아 수정치를 충분히 반영하지 못함",
                    "표본 편향 — 조사 대상이 편향되었다",
                    "생존자 편향 — 성공한 투자자만 보도되었다"
                ],
                "answer_index": 1,
                "xp_reward": 20,
                "hint": "투자자가 '나중에 바뀐 숫자'보다 '처음 본 숫자'에 더 크게 반응한 이유가 뭘까요?",
                "base_explanation": "처음 본 숫자가 머릿속에 닻처럼 박혀서 이후 수정된 정보를 제대로 반영하지 못하는 게 앵커링이에요. 미국 고용지표는 초기 발표 후 수일~수개월에 걸쳐 수정되는 구조인데, 많은 투자자가 첫 숫자에 이미 반응해버립니다."
            }
        ]
    }
}

SESSIONS = {}

@require_http_methods(["GET"])
def quiz_list(request):
    items = [{"id": q["id"], "title": q["title"], "category_label": q["category_label"], "difficulty": q["difficulty"], "xp_reward": q["xp_reward"]} for q in QUIZZES.values()]
    return JsonResponse({"success": True, "data": {"items": items}})

@require_http_methods(["GET"])
def quiz_detail(request, quiz_id):
    quiz = QUIZZES.get(quiz_id)
    if not quiz:
        return JsonResponse({"success": False, "error": "NOT_FOUND"}, status=404)
    return JsonResponse({"success": True, "data": quiz})

@csrf_exempt
@require_http_methods(["POST"])
def quiz_start(request, quiz_id):
    quiz = QUIZZES.get(quiz_id)
    if not quiz:
        return JsonResponse({"success": False, "error": "NOT_FOUND"}, status=404)
    session_id = str(uuid.uuid4())
    SESSIONS[session_id] = {"quiz_id": quiz_id, "current_index": 0, "score": 0, "hint_used": []}
    first_q = {k: v for k, v in quiz["questions"][0].items() if k != "answer_index"}
    return JsonResponse({"success": True, "data": {"session_id": session_id, "first_question": first_q}})

@require_http_methods(["GET"])
def get_question(request, session_id, index):
    session = SESSIONS.get(session_id)
    if not session:
        return JsonResponse({"success": False, "error": "NOT_FOUND"}, status=404)
    quiz = QUIZZES[session["quiz_id"]]
    if index >= len(quiz["questions"]):
        return JsonResponse({"success": False, "error": "NOT_FOUND"}, status=404)
    q = {k: v for k, v in quiz["questions"][index].items() if k != "answer_index"}
    return JsonResponse({"success": True, "data": q})

@csrf_exempt
@require_http_methods(["POST"])
def submit_answer(request, session_id):
    session = SESSIONS.get(session_id)
    if not session:
        return JsonResponse({"success": False, "error": "NOT_FOUND"}, status=404)

    body = json.loads(request.body)
    choice_index = body.get("choice_index")
    quiz = QUIZZES[session["quiz_id"]]
    current_q = quiz["questions"][session["current_index"]]

    correct = choice_index == current_q["answer_index"]
    hint_penalty = -10 if current_q["id"] in session["hint_used"] else 0
    xp = max(0, current_q["xp_reward"] + hint_penalty) if correct else 0

    session["score"] += xp
    session["current_index"] += 1
    finished = session["current_index"] >= len(quiz["questions"])

    return JsonResponse({"success": True, "data": {
        "correct": correct,
        "answer_index": current_q["answer_index"],
        "explanation": current_q["base_explanation"],
        "xp_earned": xp,
        "next_question_index": session["current_index"],
        "finished": finished
    }})

@csrf_exempt
@require_http_methods(["POST"])
def get_hint(request, session_id):
    session = SESSIONS.get(session_id)
    if not session:
        return JsonResponse({"success": False, "error": "NOT_FOUND"}, status=404)

    quiz = QUIZZES[session["quiz_id"]]
    current_q = quiz["questions"][session["current_index"]]

    if current_q["id"] in session["hint_used"]:
        return JsonResponse({"success": False, "error": "ALREADY_DONE"}, status=409)

    session["hint_used"].append(current_q["id"])
    return JsonResponse({"success": True, "data": {
        "hint": current_q["hint"],
        "hint_xp_penalty": -10
    }})

@csrf_exempt
@require_http_methods(["POST"])
def complete_session(request, session_id):
    session = SESSIONS.get(session_id)
    if not session:
        return JsonResponse({"success": False, "error": "NOT_FOUND"}, status=404)
    quiz = QUIZZES[session["quiz_id"]]
    total = len(quiz["questions"])
    correct_count = session["score"] // 30
    return JsonResponse({"success": True, "data": {
        "score": f"{correct_count}/{total}",
        "xp_earned": session["score"],
        "accuracy": round(correct_count / total, 2)
    }})
