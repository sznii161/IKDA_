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
