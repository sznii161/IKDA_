import React, { useState } from 'react';

type Mode = 'text' | 'url';

interface Props {
  text: string;
  onTextChange: (v: string) => void;
  onAnalyze: () => void;
  onUrlFetch: (url: string) => Promise<void>;
  loading: boolean;
  fetchingUrl: boolean;
}

const MAX = 5000;

export default function SearchFilter({ text, onTextChange, onAnalyze, onUrlFetch, loading, fetchingUrl }: Props) {
  const [mode, setMode] = useState<Mode>('text');
  const [url, setUrl] = useState('');

  const handleUrlSubmit = async () => {
    if (!url.trim()) return;
    await onUrlFetch(url.trim());
    setMode('text');
  };

  const tabStyle = (active: boolean): React.CSSProperties => ({
    padding: '8px 20px', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
    border: 'none', borderRadius: '8px 8px 0 0',
    background: active ? '#6c63ff' : '#eee', color: active ? '#fff' : '#666', transition: 'all 0.2s',
  });

  return (
    <div style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.07)', marginBottom: 28 }}>
      <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
        <button style={tabStyle(mode === 'text')} onClick={() => setMode('text')}>✏️ 텍스트 직접 입력</button>
        <button style={tabStyle(mode === 'url')} onClick={() => setMode('url')}>🔗 기사 링크</button>
      </div>

      {mode === 'url' ? (
        <div>
          <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: '#444', marginBottom: 10 }}>기사 URL 붙여넣기</label>
          <input type="url" placeholder="https://example.com/article" value={url}
            onChange={(e) => setUrl(e.target.value)} disabled={fetchingUrl}
            onKeyDown={(e) => { if (e.key === 'Enter') handleUrlSubmit(); }}
            style={{ width: '100%', border: '1.5px solid #e0e0e0', borderRadius: 10, padding: '12px 14px', fontSize: '0.95rem', outline: 'none', fontFamily: 'inherit' }}
          />
          <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem', color: '#999' }}>Enter 또는 버튼으로 본문을 가져옵니다</span>
            <button className="btn-primary" onClick={handleUrlSubmit} disabled={fetchingUrl || !url.trim()} style={{ padding: '10px 24px', fontSize: '0.9rem' }}>
              {fetchingUrl ? '가져오는 중...' : '본문 가져오기'}
            </button>
          </div>
        </div>
      ) : (
        <div>
          <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: '#444', marginBottom: 10 }}>경제 기사 또는 보고서 붙여넣기</label>
          <textarea placeholder="분석할 텍스트를 여기에 붙여넣으세요. (최대 5,000자)"
            value={text} onChange={(e) => onTextChange(e.target.value)} maxLength={MAX} rows={10} disabled={loading}
            style={{ width: '100%', border: '1.5px solid #e0e0e0', borderRadius: 10, padding: 14, fontSize: '0.95rem', resize: 'vertical', outline: 'none', fontFamily: 'inherit', lineHeight: 1.6 }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
            <span style={{ fontSize: '0.82rem', color: text.length >= MAX ? '#e74c3c' : '#999' }}>
              {text.length.toLocaleString()} / {MAX.toLocaleString()}자
            </span>
            <button className="btn-primary" onClick={onAnalyze} disabled={loading || text.trim().length < 10} style={{ padding: '10px 24px', fontSize: '0.9rem' }}>
              {loading ? '분석 중...' : '편향 진단하기'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
