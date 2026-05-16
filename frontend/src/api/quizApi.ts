import axios from 'axios';

export interface Quiz {
  id: string;
  title: string;
  category_label: string;
  difficulty: 'easy' | 'medium' | 'hard' | string;
  xp_reward: number;
}

export interface QuizDetail {
  id: string;
  title: string;
  description?: string;
}

export interface StartSessionResponse {
  session_id: string;
  first_question: Question;
}

export interface Question {
  id: number;
  quiz_id: string;
  index: number;
  text: string;
  choices: string[];
}

export interface AnswerResponse {
  correct: boolean;
  xp_earned: number;
  explanation: string;
  finished: boolean;
}

export interface HintResponse {
  hint: string;
}

export interface CompleteResponse {
  success: boolean;
  total_xp: number;
}

const BASE = 'http://127.0.0.1:8000/api';

export const getQuizList = async (): Promise<Quiz[]> => {
  const res = await axios.get(`${BASE}/quizzes/`);
  return res.data?.data?.items || res.data?.items || res.data || [];
};

export const getQuizDetail = async (quizId: string): Promise<QuizDetail> => {
  const res = await axios.get(`${BASE}/quizzes/${quizId}/`);
  return res.data?.data || res.data;
};

export const startQuiz = async (quizId: string): Promise<StartSessionResponse> => {
  const res = await axios.post(`${BASE}/quizzes/${quizId}/start/`);
  return res.data?.data || res.data;
};

export const submitAnswer = async (sessionId: string, choiceIndex: number): Promise<AnswerResponse> => {
  const res = await axios.post(`${BASE}/quiz-sessions/${sessionId}/answer/`, { choice_index: choiceIndex });
  return res.data?.data || res.data;
};

export const getHint = async (sessionId: string, questionId?: number): Promise<HintResponse> => {
  const res = await axios.post(`${BASE}/quiz-sessions/${sessionId}/hint/`, { question_id: questionId });
  return res.data?.data || res.data;
};

export const completeQuiz = async (sessionId: string): Promise<CompleteResponse> => {
  const res = await axios.post(`${BASE}/quiz-sessions/${sessionId}/complete/`);
  return res.data?.data || res.data;
};