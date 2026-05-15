import React from 'react';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

const MAX = 5000;

export default function TextInput({ value, onChange, onSubmit, loading }: Props) {
  return (
    <div style={{
      background: '#fff', borderRadius: 16, padding: 24,
      boxShadow: '0 2px 12px rgba(0,0,0,0.07)', marginBottom: 28,
    }}>
      <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, color: '#444', marginBottom: 10 }}>
        경제 기사 또는 보고서 붙여넣기
      </label>
      <textarea
        style={{
          width: '100%', border: '1.5px solid #e0e0e0', borderRadius: 10,
          padding: 14, fontSize: '0.95rem', resize: 'vertical', outline: 'none',
          fontFamily: 'inherit', lineHeight: 1.6, minHeight: 200,
        }}
        placeholder="분석할 텍스트를 여기에 붙여넣으세요. (최대 5,000자)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={MAX}
        disabled={loading}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
        <span style={{ fontSize: '0.82rem', color: value.length >= MAX ? '#e74c3c' : '#999' }}>
          {value.length.toLocaleString()} / {MAX.toLocaleString()}자
        </span>
        <button
          onClick={onSubmit}
          disabled={loading || value.trim().length < 10}
          style={{
            background: '#6c63ff', color: '#fff', border: 'none', borderRadius: 10,
            padding: '10px 24px', fontSize: '0.95rem', fontWeight: 700, cursor: 'pointer',
            opacity: (loading || value.trim().length < 10) ? 0.5 : 1,
          }}
        >
          {loading ? '분석 중...' : '편향 진단하기'}
        </button>
      </div>
    </div>
  );
}
