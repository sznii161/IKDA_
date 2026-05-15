import React from 'react';
import { Link } from 'react-router-dom';

export default function GamePage() {
  const cards = [
    { icon: '❓', title: '편향 유형 퀴즈', desc: '기사를 읽고 편향 유형 맞추기', link: '/quiz' },
    { icon: '📝', title: '보고서 챌린지', desc: '내 데이터로 보고서 작성해보기', link: null },
    { icon: '🏆', title: '리터러시 레벨', desc: '점수 쌓고 랭킹에 도전하기', link: null },
    { icon: '📚', title: '오늘의 편향 학습', desc: '짧은 학습 카드로 개념 익히기', link: null },
  ];

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', textAlign: 'center' }}>
      <div style={{ fontSize: '5rem', marginBottom: 24 }}>🎮</div>
      <h1 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: 12 }}>편향 퀴즈 게임</h1>
      <p style={{ fontSize: '1.05rem', color: '#555', lineHeight: 1.7, marginBottom: 40, maxWidth: 480 }}>
        게임 페이지입니다.<br />퀴즈 풀기, 보고서 작성 등 다양한 게임 콘텐츠가 곧 추가될 예정이에요!
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, width: '100%', maxWidth: 480, marginBottom: 40 }}>
        {cards.map(({ icon, title, desc, link }, i) => {
          const inner = (
            <div style={{ background: '#fff', borderRadius: 14, padding: '20px 16px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', position: 'relative', overflow: 'hidden', cursor: link ? 'pointer' : 'default' }}>
              {!link && (
                <div style={{ position: 'absolute', top: 10, right: 10, background: '#6c63ff22', color: '#6c63ff', fontSize: '0.65rem', fontWeight: 800, borderRadius: 99, padding: '2px 8px' }}>
                  Coming Soon
                </div>
              )}
              <div style={{ fontSize: '1.8rem', marginBottom: 8 }}>{icon}</div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 4 }}>{title}</div>
              <div style={{ fontSize: '0.8rem', color: '#888', lineHeight: 1.5 }}>{desc}</div>
            </div>
          );
          return link ? <Link key={i} to={link} style={{ textDecoration: 'none' }}>{inner}</Link> : <div key={i}>{inner}</div>;
        })}
      </div>
      <Link to="/" className="btn-secondary">← 홈으로 돌아가기</Link>
    </div>
  );
}
