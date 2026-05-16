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

export interface CompleteResponse {
  success: boolean;
  total_xp: number;
}