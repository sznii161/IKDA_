import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getQuizList } from '../api/quizApi';
import { Quiz } from '../types/quiz';

const difficultyLabel = (d: string) => ({ easy: '🟢 쉬움', medium: '🟡 보통', hard: '🔴 어려움' }[d] ?? d);
const difficultyColor = (d: string) => ({ easy: '#27ae60', medium: '#f39c12', hard: '#e74c3c' }[d] ?? '#666');

export default function QuizListPage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    getQuizList()
      .then(setQuizzes)
      .catch(() => setError('퀴즈 목록을 불러오지 못했습니다.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container">
      <h1 style={{ fontSize: '1.8rem', marginBottom: 4 }}>일일 퀴즈</h1>
      <p style={{ color: '#666', marginBottom: 20, fontSize: '0.95rem' }}>
        경제 데이터 편향을 직접 탐지해보세요
      </p>

      {loading && (
        <div style={{ textAlign: 'center', padding: 40, color: '#6c63ff', fontWeight: 700 }}>
          📋 퀴즈 목록을 불러오는 중...
        </div>
      )}

      {error && (
        <div style={{ background: '#fff5f5', border: '1.5px solid #e74c3c', borderRadius: 12, padding: '16px 20px', color: '#e74c3c' }}>
          ⚠️ {error}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            onClick={() => navigate(`/quiz/${quiz.id}`)}
            style={{
              background: '#fff', borderRadius: 16, padding: 24,
              boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
              cursor: 'pointer', transition: 'transform 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: '0.85rem', color: '#6c63ff', fontWeight: 700, background: '#f0eeff', borderRadius: 8, padding: '3px 10px' }}>
                {quiz.category_label}
              </span>
              <span style={{ fontSize: '0.85rem', color: difficultyColor(quiz.difficulty), fontWeight: 600 }}>
                {difficultyLabel(quiz.difficulty)}
              </span>
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 8, color: '#222' }}>{quiz.title}</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.9rem', color: '#888' }}>XP 획득 가능</span>
              <span style={{ fontSize: '1rem', fontWeight: 700, color: '#f39c12' }}>+{quiz.xp_reward} XP</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
