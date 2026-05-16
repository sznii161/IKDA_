// @ts-nocheck
/* eslint-disable */
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { startQuiz, submitAnswer, getHint, completeQuiz } from '../api/quizApi';

export default function QuizPlayPage() {
  const { quizId } = useParams<{ quizId: string }>();
  const navigate = useNavigate();

  const [sessionId, setSessionId] = useState<any>(null);
  const [question, setQuestion] = useState<any>(null);
  const [selected, setSelected] = useState<any>(null);
  const [result, setResult] = useState<any>(null);
  const [hint, setHint] = useState<any>(null);
  const [hintUsed, setHintUsed] = useState<any>(false);
  const [complete, setComplete] = useState<any>(null);
  const [loading, setLoading] = useState<any>(true);
  const [error, setError] = useState<any>(null);
  const [totalEarnedXp, setTotalEarnedXp] = useState<any>(0);

  useEffect(() => {
    if (!quizId) return;
    startQuiz(quizId)
      .then((res: any) => { 
        setSessionId(res.session_id); 
        setQuestion(res.first_question); 
      })
      .catch(() => setError('퀴즈를 시작하지 못했습니다.'))
      .finally(() => setLoading(false));
  }, [quizId]);

  const handleAnswer = async (index: number) => {
    if (!sessionId || selected !== null) return;
    
    setSelected(index);
    try {
      const res: any = await submitAnswer(sessionId, index);
      setResult(res);

      const earned = res.xp_earned ?? 0; 
      setTotalEarnedXp((prev: any) => prev + earned);

    } catch (err) {
      setError('답안 제출 중 오류가 발생했습니다.');
    }
  };

  const handleHint = async () => {
    if (!sessionId || !question || hintUsed) return;
    
    try {
      const res: any = await getHint(sessionId, question.id);
      setHint(res.hint);
      setHintUsed(true);
      
      setTotalEarnedXp((prev: any) => {
        const nextXp = prev - 10;
        return nextXp < 0 ? 0 : nextXp;
      });
    } catch (err) {
      alert('힌트를 불러오지 못했습니다.');
    }
  };

  const handleNext = async () => {
    if (!result || !sessionId) return;

    if (result.finished) {
      try {
        const comp: any = await completeQuiz(sessionId);
        setComplete(comp);
      } catch (err) {
        setError('퀴즈 종료 처리 중 오류가 발생했습니다.');
      }
      return;
    }

    setSelected(null);
    setResult(null);
    setHint(null);
    setHintUsed(false);
  };

  if (loading) return <div style={{ padding: 20 }}>로딩 중...</div>;
  if (error) return <div style={{ padding: 20, color: 'red' }}>{error}</div>;

  if (complete) {
    const finalXp = totalEarnedXp;

    return (
      <div style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 20 }}>🎉 퀴즈 완료!</h2>
        <div style={{ background: '#f8f9fa', borderRadius: 16, padding: 24, marginBottom: 30 }}>
          <p style={{ fontSize: '1.1rem', marginBottom: 10 }}>획득한 총 XP</p>
          <p style={{ fontSize: '2.5rem', fontWeight: 900, color: '#6c63ff' }}>+{finalXp} XP</p>
        </div>
        <button onClick={() => navigate('/game')}
          style={{ width: '100%', background: '#6c63ff', color: '#fff', border: 'none', borderRadius: 12, padding: '16px', fontWeight: 700, cursor: 'pointer' }}>
          목록으로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: 600, margin: '0 auto' }}>
      <div style={{ marginBottom: 30 }}>
        <span style={{ background: '#eee', padding: '4px 12px', borderRadius: 20, fontSize: '0.8rem', fontWeight: 600 }}>
          Question {question?.index}
        </span>
        <h2 style={{ marginTop: 16, fontSize: '1.25rem', lineHeight: 1.5, fontWeight: 700 }}>
          {question?.text}
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
        {question?.choices?.map((choice: any, idx: number) => {
          let backgroundColor = '#f8f9fa';
          let color = '#333';
          
          if (selected === idx) {
            if (result) {
              backgroundColor = result.correct ? '#eafaf1' : '#fff5f5';
              color = result.correct ? '#27ae60' : '#e74c3c';
            } else {
              backgroundColor = '#6c63ff';
              color = '#fff';
            }
          }

          return (
            <button key={idx} onClick={() => handleAnswer(idx)} disabled={selected !== null}
              style={{ background: backgroundColor, border: 'none', borderRadius: 12, padding: '16px 20px', fontSize: '0.95rem', color, fontWeight: 600, cursor: selected !== null ? 'default' : 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>
              {choice}
            </button>
          );
        })}
      </div>

      {!result && (
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          {hint ? (
            <div style={{ background: '#fff9db', padding: '12px', borderRadius: 10, fontSize: '0.9rem', border: '1px solid #ffec99' }}>
              💡 {hint}
            </div>
          ) : (
            <button onClick={handleHint} disabled={hintUsed}
              style={{ background: 'transparent', border: '1.5px solid #ffc107', borderRadius: 10, padding: '10px 20px', color: '#856404', fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem' }}>
              💡 힌트 보기 (-10 XP)
            </button>
          )}
        </div>
      )}

      {result && (
        <div style={{ marginTop: 20 }}>
          <div style={{ background: result.correct ? '#eafaf1' : '#fff5f5', borderRadius: 12, padding: '16px 20px', marginBottom: 16 }}>
            <p style={{ fontWeight: 800, color: result.correct ? '#27ae60' : '#e74c3c', marginBottom: 6 }}>
              {result.correct ? '✅ 정답!' : '❌ 오답'} +{result.xp_earned ?? 0} XP
            </p>
            <p style={{ fontSize: '0.9rem', color: '#444', lineHeight: 1.6 }}>{result.explanation}</p>
          </div>
          <button onClick={handleNext}
            style={{ width: '100%', background: '#6c63ff', color: '#fff', border: 'none', borderRadius: 12, padding: '16px', fontWeight: 700, cursor: 'pointer' }}>
              {result.finished ? '결과 보기' : '다음 문제'}
          </button>
        </div>
      )}
    </div>
  );
}