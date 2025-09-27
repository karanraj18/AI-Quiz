export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface Quiz {
  id: string;
  topic: string;
  questions: Question[];
  createdAt: Date;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  correctAnswers: number[];
  userAnswers: (number | null)[];
  completedAt: Date;
}

export interface Topic {
  id: string;
  name: string;
  description: string;
  icon: string;
  gradient: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface AIFeedback {
  message: string;
  encouragement: string;
  recommendations: string[];
}

export type Theme = 'light' | 'dark';

export interface AppState {
  currentScreen: 'topic-selection' | 'loading' | 'quiz' | 'results';
  selectedTopic: Topic | null;
  currentQuiz: Quiz | null;
  quizResult: QuizResult | null;
  aiFeedback: AIFeedback | null;
  theme: Theme;
  isLoading: boolean;
  error: string | null;
}

export interface QuizProgress {
  currentQuestionIndex: number;
  answeredQuestions: Set<number>;
  userAnswers: (number | null)[];
  timeStarted: Date;
  timePerQuestion: number[];
}