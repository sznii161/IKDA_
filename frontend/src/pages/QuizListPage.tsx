import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getQuizList, Quiz } from '../api/quizApi';

const difficultyLabel = (d: string) => ({ easy: '🟢 쉬움', medium: '🟡 보통', hard: '🔴 어려움' }[d] ?? d);
const difficultyColor = (d: string) => ({ easy: '#27ae60', medium: '#f39c12', hard: '#e74c3c' }[d] ?? '#666');

export default function QuizListPage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    getQuizList()
      .then((data) => setQuizzes(data))
      .catch(() => setError('퀴즈 목록을 불러오지 못했습니다.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container" style={{ padding: 20 }}>로딩 중...</div>;
  if (error) return <div className="container" style={{ padding: 20, color: 'red' }}>{error}</div>;

  return (
    <div className="container" style={{ padding: '20px', maxWidth: 800, margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 24 }}>일일 퀴즈</h1>
      <p style={{ color: '#666', marginBottom: 30 }}>경제 데이터 편향을 직접 탐지해보세요</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {quizzes.map((quiz: Quiz) => (
          <div key={quiz.id} 
            style={{ background: '#fff', border: '1px solid #e1e4e6', borderRadius: 16, padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: difficultyColor(quiz.difficulty) }}>
                  {difficultyLabel(quiz.difficulty)}
                </span>
                <span style={{ color: '#aaa', fontSize: '0.85rem' }}>•</span>
                <span style={{ color: '#888', fontSize: '0.85rem', fontWeight: 500 }}>
                  {quiz.xp_reward} XP
                </span>
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0, color: '#1a1a1a' }}>
                {quiz.title}
              </h3>
            </div>
            <button onClick={() => navigate(`/quiz/${quiz.id}`)}
              style={{ background: '#6c63ff', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 700, cursor: 'pointer', transition: 'background 0.2s' }}>
              도전하기
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}