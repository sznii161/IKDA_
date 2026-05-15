import React from 'react';
import { Link } from 'react-router-dom';
import { hasApiKey } from '../apiKey';

const BIAS_TYPES = [
  { emoji: '🖼️', name: '프레이밍',    desc: '특정 관점에서만 사실을 제시해 독자의 인식을 유도' },
  { emoji: '🍒', name: '체리피킹',    desc: '유리한 데이터만 선택적으로 인용' },
  { emoji: '⚓', name: '앵커링',      desc: '특정 수치나 기준점을 먼저 제시해 판단을 유도' },
  { emoji: '😱', name: '감정적 호소', desc: '공포·불안 등 감정을 자극해 논리적 판단을 방해' },
  { emoji: '🔍', name: '확증 편향',   desc: '결론에 맞는 근거만 선택적으로 제시' },
  { emoji: '📢', name: '과장/축소',   desc: '사실의 규모나 중요성을 왜곡' },
];

export default function HomePage() {
  const keyReady = hasApiKey();

  return (
    <div className="container">

      {/* API 키 미설정 배너 */}
      {!keyReady && (
        <div style={{
          background: '#fff3cd', border: '1.5px solid #ffc107',
          borderRadius: 12, padding: '14px 20px', marginBottom: 24,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10,
        }}>
          <span style={{ fontSize: '0.9rem', color: '#856404', fontWeight: 600 }}>
            ⚠️ OpenAI API 키가 설정되지 않았습니다. 편향 진단을 사용하려면 키를 입력해주세요.
          </span>
          <Link to="/settings" style={{ fontSize: '0.85rem', color: '#6c63ff', fontWeight: 700, textDecoration: 'none' }}>
            설정하기 →
          </Link>
        </div>
      )}

      {/* Hero */}
      <div style={{
        textAlign: 'center', padding: '60px 20px 48px',
        background: 'linear-gradient(135deg, #6c63ff18 0%, #f5f6fa 100%)',
        borderRadius: 24, marginBottom: 48,
      }}>
        <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>📰</div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 900, marginBottom: 12, lineHeight: 1.3 }}>Bias Detector</h1>
        <p style={{ fontSize: '1.1rem', color: '#555', lineHeight: 1.7, maxWidth: 520, margin: '0 auto 36px' }}>
          경제 기사와 공공기관 보고서 속<br />
          숨겨진 <strong style={{ color: '#6c63ff' }}>편향 패턴</strong>을 AI로 진단합니다
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/analyze" className="btn-primary" style={{ fontSize: '1.05rem', padding: '14px 36px' }}>
            🔍 지금 진단하기
          </Link>
          <Link to="/game" className="btn-secondary" style={{ fontSize: '1.05rem', padding: '14px 36px' }}>
            🎮 편향 퀴즈 게임
          </Link>
        </div>
      </div>

      {/* How it works */}
      <section style={{ marginBottom: 48 }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 24, textAlign: 'center' }}>어떻게 동작하나요?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {[
            { step: '01', icon: '📋', title: '텍스트 or URL 입력', desc: '기사 본문을 붙여넣거나\n기사 링크를 입력하세요' },
            { step: '02', icon: '🤖', title: 'AI 분석',            desc: 'GPT-4o-mini가\n편향 패턴을 탐지합니다' },
            { step: '03', icon: '📊', title: '결과 확인',           desc: '편향 유형·심각도·원문 발췌를\n한눈에 확인하세요' },
          ].map(({ step, icon, title, desc }) => (
            <div key={step} style={{ background: '#fff', borderRadius: 16, padding: '24px 20px', textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#6c63ff', marginBottom: 8, letterSpacing: 1 }}>STEP {step}</div>
              <div style={{ fontSize: '2rem', marginBottom: 10 }}>{icon}</div>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>{title}</div>
              <div style={{ fontSize: '0.85rem', color: '#777', whiteSpace: 'pre-line', lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Bias Types */}
      <section style={{ marginBottom: 48 }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 24, textAlign: 'center' }}>탐지하는 편향 유형</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
          {BIAS_TYPES.map(({ emoji, name, desc }) => (
            <div key={name} style={{ background: '#fff', borderRadius: 12, padding: '16px 20px', display: 'flex', alignItems: 'flex-start', gap: 14, boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}>
              <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>{emoji}</span>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>{name}</div>
                <div style={{ fontSize: '0.84rem', color: '#666', lineHeight: 1.5 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Game Banner */}
      <section style={{
        background: 'linear-gradient(135deg, #11998e, #38ef7d)',
        borderRadius: 20, padding: '36px 32px', marginBottom: 32,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20,
      }}>
        <div>
          <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#fff', marginBottom: 8 }}>🎮 편향 퀴즈 게임</div>
          <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            게임처럼 재밌게 데이터 리터러시를 키워보세요<br />퀴즈를 풀며 편향 감지 능력을 레벨업!
          </div>
        </div>
        <Link to="/game" style={{
          background: '#fff', color: '#11998e', border: 'none', borderRadius: 12,
          padding: '14px 32px', fontSize: '1rem', fontWeight: 800, cursor: 'pointer',
          textDecoration: 'none', display: 'inline-block', whiteSpace: 'nowrap',
        }}>
          게임 시작하기 →
        </Link>
      </section>

      {/* Bottom CTA */}
      <div style={{ textAlign: 'center', padding: '40px 20px', background: '#6c63ff', borderRadius: 20 }}>
        <p style={{ color: '#fff', fontSize: '1.15rem', fontWeight: 700, marginBottom: 20 }}>
          지금 바로 기사를 분석해보세요
        </p>
        <Link to="/analyze" className="btn-primary" style={{ background: '#fff', color: '#6c63ff', padding: '12px 32px' }}>
          편향 진단 시작하기
        </Link>
      </div>
    </div>
  );
}
