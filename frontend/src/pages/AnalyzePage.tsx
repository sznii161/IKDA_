import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { analyzeText, fetchUrlText } from '../api/analyze';
import { AnalyzeResponse } from '../types';
import { hasApiKey } from '../apiKey';
import SearchFilter from '../SearchFilter';
import BiasCard from '../BiasCard';

const scoreColor = (s: number) => s < 30 ? '#27ae60' : s < 60 ? '#f39c12' : '#e74c3c';

export default function AnalyzePage() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetchingUrl, setFetchingUrl] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true); setError(null); setResult(null);
    try { setResult(await analyzeText(text)); }
    catch (e: unknown) { setError(e instanceof Error ? e.message : '알 수 없는 오류가 발생했습니다.'); }
    finally { setLoading(false); }
  };

  const handleUrlFetch = async (url: string) => {
    setFetchingUrl(true); setError(null);
    try { setText(await fetchUrlText(url)); }
    catch (e: unknown) { setError(e instanceof Error ? e.message : 'URL에서 텍스트를 가져오지 못했습니다.'); }
    finally { setFetchingUrl(false); }
  };

  return (
    <div className="container">
      <h1 style={{ fontSize: '1.8rem', marginBottom: 4 }}>편향 진단</h1>
      <p style={{ color: '#666', marginBottom: 20, fontSize: '0.95rem' }}>
        경제 기사 · 공공기관 보고서의 편향 패턴을 AI로 분석합니다
      </p>

      {/* API 키 미설정 경고 */}
      {!hasApiKey() && (
        <div style={{
          background: '#fff3cd', border: '1.5px solid #ffc107', borderRadius: 12,
          padding: '14px 20px', marginBottom: 20,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10,
        }}>
          <span style={{ fontSize: '0.9rem', color: '#856404', fontWeight: 600 }}>
            ⚠️ API 키가 설정되지 않아 분석을 실행할 수 없습니다.
          </span>
          <Link to="/settings" style={{ fontSize: '0.85rem', color: '#6c63ff', fontWeight: 700, textDecoration: 'none' }}>
            ⚙️ 설정하기 →
          </Link>
        </div>
      )}

      <SearchFilter text={text} onTextChange={setText} onAnalyze={handleAnalyze}
        onUrlFetch={handleUrlFetch} loading={loading} fetchingUrl={fetchingUrl} />

      {(loading || fetchingUrl) && (
        <div style={{ textAlign: 'center', padding: 40, color: '#6c63ff', fontWeight: 700 }}>
          {fetchingUrl ? '🌐 기사 본문을 가져오는 중...' : '🔍 AI가 편향을 분석하는 중...'}
        </div>
      )}

      {error && (
        <div style={{ background: '#fff5f5', border: '1.5px solid #e74c3c', borderRadius: 12, padding: '16px 20px', color: '#e74c3c', marginBottom: 20 }}>
          ⚠️ {error}
          {error.includes('API 키') && (
            <> — <Link to="/settings" style={{ color: '#e74c3c', fontWeight: 700 }}>⚙️ 설정 바로가기</Link></>
          )}
        </div>
      )}

      {result && (
        <div style={{ background: '#fff', borderRadius: 16, padding: 28, boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: 20 }}>분석 결과</h2>
          <div style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: 600 }}>편향 심각도</span>
              <span style={{ fontSize: '1.4rem', fontWeight: 900, color: scoreColor(result.overall_score) }}>{result.overall_score}점</span>
            </div>
            <div style={{ background: '#f0f0f0', borderRadius: 99, height: 10, overflow: 'hidden' }}>
              <div style={{ width: `${result.overall_score}%`, height: '100%', background: scoreColor(result.overall_score), borderRadius: 99, transition: 'width 0.6s ease' }} />
            </div>
          </div>
          <p style={{ fontSize: '0.95rem', lineHeight: 1.7, color: '#444', background: '#f8f8ff', borderRadius: 10, padding: '14px 16px', marginBottom: 24 }}>
            {result.summary}
          </p>
          {result.biases.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 30, color: '#27ae60', fontWeight: 600 }}>✅ 편향이 감지되지 않았습니다.</div>
          ) : (
            <>
              <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: 14 }}>총 <strong>{result.biases.length}개</strong>의 편향 패턴 발견</div>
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
