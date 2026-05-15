import axios from 'axios';
import { Quiz, QuizDetail, StartSessionResponse, AnswerResponse, HintResponse, CompleteResponse } from '../types/quiz';

const BASE = 'http://127.0.0.1:8000/api';

export const getQuizList = async (): Promise<Quiz[]> => {
  const res = await axios.get(`${BASE}/quizzes/`);
  return res.data.data.items;
};

export const getQuizDetail = async (quizId: string): Promise<QuizDetail> => {
  const res = await axios.get(`${BASE}/quizzes/${quizId}/`);
  return res.data.data;
};

export const startQuiz = async (quizId: string): Promise<StartSessionResponse> => {
  const res = await axios.post(`${BASE}/quizzes/${quizId}/start/`);
  return res.data.data;
};

export const submitAnswer = async (sessionId: string, choiceIndex: number): Promise<AnswerResponse> => {
  const res = await axios.post(`${BASE}/quiz-sessions/${sessionId}/answer/`, { choice_index: choiceIndex });
  return res.data.data;
};

export const getHint = async (sessionId: string): Promise<HintResponse> => {
  const res = await axios.post(`${BASE}/quiz-sessions/${sessionId}/hint/`);
  return res.data.data;
};

export const completeQuiz = async (sessionId: string): Promise<CompleteResponse> => {
  const res = await axios.post(`${BASE}/quiz-sessions/${sessionId}/complete/`);
  return res.data.data;
};
