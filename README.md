# Bias Detector

## Pages

| 경로 | 설명 |
|---|---|
| `/` | 홈 |
| `/analyze` | 편향 진단 |
| `/game` | 퀴즈 게임 (Coming Soon) |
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
