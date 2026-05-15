import { AnalyzeResponse } from '../types';
import { getApiKey } from '../apiKey';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8000';

export async function fetchUrlText(url: string): Promise<string> {
  const res = await fetch(`${API_BASE}/api/fetch-url/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? 'URL에서 텍스트를 가져오지 못했습니다.');
  return data.text as string;
}

export async function analyzeText(text: string): Promise<AnalyzeResponse> {
  const res = await fetch(`${API_BASE}/api/analyze/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // api_key를 body에 포함 — 서버에 환경변수 키가 있으면 무시됨
    body: JSON.stringify({ text, api_key: getApiKey() }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? '분석 중 오류가 발생했습니다.');
  return data as AnalyzeResponse;
}
