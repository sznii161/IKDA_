# Bias Detector

경제 기사 및 공공기관 보고서의 **편향 패턴을 AI로 진단**하는 Django + React 웹 서비스

## Overview

Bias Detector는 사용자가 경제 기사나 보고서를 붙여넣으면 GPT-4o-mini가 편향 패턴을 분석해주는 서비스입니다.
프레이밍, 체리피킹, 앵커링 등 6가지 편향 유형을 탐지하고 심각도와 함께 원문 발췌 구절을 제공합니다.

텍스트 입력 → POST /api/analyze/ → GPT-4o-mini 분석 → 편향 카드 + 점수 게이지 렌더링

## Features

- **편향 진단** — 붙여넣은 텍스트를 GPT가 실시간 분석
- **6가지 편향 유형** — 프레이밍, 체리피킹, 앵커링, 감정적 호소, 확증 편향, 과장/축소
- **심각도 표시** — 낮음 / 중간 / 높음 레이블 + 색상 구분
- **점수 게이지** — 0~100점 종합 편향 심각도 시각화
- **원문 인용** — 실제 편향 구절 발췌 표시

## Service Flow

```
사용자 → 텍스트 입력 → POST /api/analyze/ → GPT-4o-mini → 편향 카드 렌더링
```

## Tech Stack

| 구분 | 기술 |
|---|---|
| Backend | Python, Django, django-cors-headers, gunicorn, OpenAI API |
| Frontend | React, TypeScript, Vite |
| Deployment | Railway (backend), Vercel (frontend) |

## Directory Structure

```
bias-detector/
├── backend/
│   ├── API_SPEC.md
│   ├── Procfile
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env.example
│   ├── main/
│   │   ├── urls.py
│   │   └── views.py
│   └── mysite/
│       ├── settings.py
│       └── urls.py
└── frontend/
    ├── .env.example
    ├── package.json
    └── src/
        ├── api/
        │   └── analyze.ts
        ├── types/
        │   └── index.ts
        ├── App.tsx
        ├── BiasCard.tsx
        ├── TextInput.tsx
        ├── index.css
        └── main.tsx
```

## Quick Start

### 1. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env          # OPENAI_API_KEY 입력 필수
python manage.py runserver
```

- Django: http://127.0.0.1:8000
- API: POST http://127.0.0.1:8000/api/analyze/

### 2. Frontend

```bash
cd frontend
npm install
npm run dev    # PowerShell: npm.cmd run dev
```

- http://localhost:5173

## Environment Variables

### backend/.env

```
SECRET_KEY=your-django-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173
OPENAI_API_KEY=sk-...
```

### frontend/.env

```
VITE_API_BASE_URL=http://127.0.0.1:8000
```

로컬에서는 기본값이 `http://127.0.0.1:8000` 으로 설정되어 있어 없이도 동작합니다.

자세한 API 명세는 `backend/API_SPEC.md` 를 참고합니다.

## Verification

**Backend**
```bash
cd backend && source venv/bin/activate
python manage.py check
```

**Frontend**
```bash
cd frontend
npm.cmd run lint
npm.cmd run build
```

## Deployment

### Railway (Backend)

Railway에서 GitHub 저장소를 연결한 뒤 `backend` 를 기준으로 배포합니다.

- Root Directory: `backend`
- Start Command: `gunicorn mysite.wsgi --bind 0.0.0.0:$PORT`
- Env: `SECRET_KEY`, `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, `OPENAI_API_KEY`

### Vercel (Frontend)

Vercel에서 `frontend` 를 기준으로 배포합니다.

- Env: `VITE_API_BASE_URL=https://your-railway-domain.up.railway.app`

배포 후 Railway의 `CORS_ALLOWED_ORIGINS` 에 Vercel 도메인을 추가해야 합니다.
