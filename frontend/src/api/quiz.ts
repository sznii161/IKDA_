export interface Quiz {
  id: string;
  title: string;
  category_label: string;
  difficulty: 'easy' | 'medium' | 'hard';
  xp_reward: number;
}

export interface Question {
  id: string;
  index: number;
  text: string;
  choices: string[];
  xp_reward: number;
  hint?: string;
}

export interface QuizDetail {
  id: string;
  title: string;
  category_label: string;
  difficulty: string;
  xp_reward: number;
  questions: Question[];
}

export interface StartSessionResponse {
  session_id: string;
  first_question: Question;
}

export interface AnswerResponse {
  correct: boolean;
  answer_index: number;
  explanation: string;
  xp_earned: number;
  next_question_index: number;
  finished: boolean;
}

export interface HintResponse {
  hint: string;
  hint_xp_penalty: number;
}

export interface CompleteResponse {
  score: string;
  xp_earned: number;
  accuracy: number;
}
