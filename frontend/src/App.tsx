import React, { useState } from 'react';
import { analyzeText } from './api/analyze';
import { AnalyzeResponse } from './types';
import TextInput from './TextInput';
import BiasCard from './BiasCard';
import './index.css';

const scoreColor = (s: number) => s < 30 ? '#27ae60' : s < 60 ? '#f39c12' : '#e74c3c';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true); setError(null); setResult(null);
    try {
      setResult(await analyzeText({ text }));
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>📰 Bias Detector</h1>
      <p className="subtitle">경제 기사 · 공공기관 보고서의 편향 패턴을 AI로 진단합니다</p>

      <TextInput value={text} onChange={setText} onSubmit={handleAnalyze} loading={loading} />

      {loading && (
        <div style={{ textAlign: 'center', padding: 40, color: '#6c63ff', fontWeight: 700 }}>
          🔍 AI가 텍스트를 분석하고 있습니다...
        </div>
      )}

      {error && (
        <div style={{
          background: '#fff5f5', border: '1.5px solid #e74c3c',
          borderRadius: 12, padding: '16px 20px', color: '#e74c3c', marginBottom: 20
        }}>
          ⚠️ {error}
        </div>
      )}

      {result && (
        <div style={{ background: '#fff', borderRadius: 16, padding: 28, boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: 20 }}>분석 결과</h2>

          {/* Score Gauge */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: 600 }}>편향 심각도</span>
              <span style={{ fontSize: '1.4rem', fontWeight: 900, color: scoreColor(result.overall_score) }}>
                {result.overall_score}점
              </span>
            </div>
            <div style={{ background: '#f0f0f0', borderRadius: 99, height: 10, overflow: 'hidden' }}>
              <div style={{
                width: `${result.overall_score}%`, height: '100%',
                background: scoreColor(result.overall_score), borderRadius: 99,
                transition: 'width 0.6s ease'
              }} />
            </div>
          </div>

          {/* Summary */}
          <p style={{
            fontSize: '0.95rem', lineHeight: 1.7, color: '#444',
            background: '#f8f8ff', borderRadius: 10, padding: '14px 16px', marginBottom: 24
          }}>
            {result.summary}
          </p>

          {/* Bias Cards */}
          {result.biases.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 30, color: '#27ae60', fontWeight: 600 }}>
              ✅ 편향이 감지되지 않았습니다.
            </div>
          ) : (
            <>
              <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: 14 }}>
                총 <strong>{result.biases.length}개</strong>의 편향 패턴 발견
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {result.biases.map((item, i) => <BiasCard key={i} item={item} />)}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
