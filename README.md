# Bias Detector

## Pages

| 경로 | 설명 |
|---|---|
| `/` | 홈 |
| `/analyze` | 편향 진단 |
| `/game` | 퀴즈 게임 |
| `/settings` | API 키 설정 |

## API 키 동작 방식

```
서버 환경변수 OPENAI_API_KEY 있음 → 서버 키 사용 (배포 시)
서버 환경변수 없음               → 사용자가 /settings 에서 입력한 키 사용 (로컬/공유 배포)
```

## Quick Start

### Backend
```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install && npm run dev
```



## Quiz & AI Engine

경제 데이터의 이면을 의심하고 분석하는 비판적 사고 훈련 시스템

### 1. 주요 기능 
| 기능 | 설명 | 비고 |
|---|---|---|
| 유형별 트레이닝 | 프레이밍, 체리피킹, 앵커링 등 3대 편향 집중 학습 | 실제 경제 사례 기반 |
| AI 힌트 시스템 | 정답 노출 없이 분석 관점만 제시하는 가이드라인 | 사용 시 -10 XP |
| 실시간 AI 해설 | 선택 답안에 따른 논리적 근거 및 데이터 편향성 분석 | GPT-4o 연동 |

### 3. 게이미피케이션
- XP 보상 로직: 정답 여부 및 힌트 사용에 따른 차등 보상 시스템

---

## Tech Stack 
- AI: OpenAI GPT-4o
- State Management: React Hooks (useState, useEffect)