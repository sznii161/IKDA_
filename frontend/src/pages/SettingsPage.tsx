import React, { useState, useEffect } from 'react';
import { getApiKey, saveApiKey, clearApiKey } from '../apiKey';

export default function SettingsPage() {
  const [key, setKey] = useState('');
  const [saved, setSaved] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setKey(getApiKey());
  }, []);

  const handleSave = () => {
    saveApiKey(key);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleClear = () => {
    clearApiKey();
    setKey('');
    setSaved(false);
  };

  const isKeySet = !!getApiKey();

  return (
    <div className="container" style={{ maxWidth: 600 }}>
      <h1 style={{ fontSize: '1.8rem', marginBottom: 4 }}>⚙️ 설정</h1>
      <p style={{ color: '#666', marginBottom: 32, fontSize: '0.95rem' }}>
        OpenAI API 키를 입력하면 편향 진단 기능을 사용할 수 있습니다
      </p>

      {/* 상태 배지 */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        background: isKeySet ? '#eafaf1' : '#fff5f5',
        border: `1.5px solid ${isKeySet ? '#27ae60' : '#e74c3c'}`,
        borderRadius: 99, padding: '6px 16px', marginBottom: 28,
      }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: isKeySet ? '#27ae60' : '#e74c3c' }}>
          {isKeySet ? '✅ API 키 설정됨' : '⚠️ API 키 미설정'}
        </span>
      </div>

      {/* API 키 입력 카드 */}
      <div style={{ background: '#fff', borderRadius: 16, padding: 28, boxShadow: '0 2px 12px rgba(0,0,0,0.07)', marginBottom: 24 }}>
        <label style={{ display: 'block', fontWeight: 700, marginBottom: 8, fontSize: '0.95rem' }}>
          OpenAI API Key
        </label>
        <div style={{ position: 'relative' }}>
          <input
            type={visible ? 'text' : 'password'}
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="sk-proj-..."
            style={{
              width: '100%', border: '1.5px solid #e0e0e0', borderRadius: 10,
              padding: '12px 48px 12px 14px', fontSize: '0.95rem', outline: 'none',
              fontFamily: 'monospace', letterSpacing: visible ? 0 : 2,
            }}
          />
          <button onClick={() => setVisible(!visible)} style={{
            position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
            background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.1rem', color: '#999',
          }}>
            {visible ? '🙈' : '👁️'}
          </button>
        </div>
        <p style={{ fontSize: '0.8rem', color: '#999', marginTop: 8, lineHeight: 1.5 }}>
          키는 브라우저 localStorage에만 저장되며 서버로 전송되지 않습니다.<br />
          서버에 API 키가 설정된 경우 이 값은 무시됩니다.
        </p>

        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
          <button
            className="btn-primary"
            onClick={handleSave}
            disabled={!key.trim()}
            style={{ flex: 1, padding: '12px 0' }}
          >
            {saved ? '✅ 저장 완료!' : '저장하기'}
          </button>
          {isKeySet && (
            <button onClick={handleClear} style={{
              padding: '12px 20px', background: '#fff', border: '1.5px solid #e74c3c',
              color: '#e74c3c', borderRadius: 10, fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem',
            }}>
              삭제
            </button>
          )}
        </div>
      </div>

      {/* 키 발급 안내 */}
      <div style={{ background: '#f8f8ff', borderRadius: 14, padding: '20px 24px', border: '1.5px solid #e0dcff' }}>
        <div style={{ fontWeight: 700, marginBottom: 12, color: '#6c63ff' }}>🔑 API 키 발급 방법</div>
        <ol style={{ paddingLeft: 20, lineHeight: 2, fontSize: '0.9rem', color: '#444' }}>
          <li><a href="https://platform.openai.com/api-keys" target="_blank" rel="noreferrer" style={{ color: '#6c63ff' }}>platform.openai.com/api-keys</a> 접속</li>
          <li>로그인 후 <strong>Create new secret key</strong> 클릭</li>
          <li>생성된 키 복사 (한 번만 표시되므로 바로 저장)</li>
          <li>위 입력창에 붙여넣고 <strong>저장하기</strong></li>
        </ol>
        <div style={{ marginTop: 12, padding: '10px 14px', background: '#fff3cd', borderRadius: 8, fontSize: '0.82rem', color: '#856404' }}>
          ⚠️ API 키는 외부에 공유하지 마세요. 사용량에 따라 요금이 발생합니다.
        </div>
      </div>
    </div>
  );
}
