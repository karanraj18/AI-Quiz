import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, Topic, Quiz, QuizResult, AIFeedback } from '../types';

type AppAction = 
  | { type: 'SET_SCREEN'; screen: AppState['currentScreen'] }
  | { type: 'SELECT_TOPIC'; topic: Topic }
  | { type: 'SET_LOADING'; isLoading: boolean }
  | { type: 'SET_QUIZ'; quiz: Quiz }
  | { type: 'SET_QUIZ_RESULT'; result: QuizResult }
  | { type: 'SET_AI_FEEDBACK'; feedback: AIFeedback }
  | { type: 'SET_ERROR'; error: string | null }
  | { type: 'RESET_QUIZ' }
  | { type: 'RESET_APP' };

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  // Helper functions
  startQuiz: (topic: Topic) => void;
  completeQuiz: (result: QuizResult) => void;
  resetQuiz: () => void;
  resetApp: () => void;
}

const initialState: AppState = {
  currentScreen: 'topic-selection',
  selectedTopic: null,
  currentQuiz: null,
  quizResult: null,
  aiFeedback: null,
  theme: 'light',
  isLoading: false,
  error: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_SCREEN':
      return { ...state, currentScreen: action.screen, error: null };
    
    case 'SELECT_TOPIC':
      return { 
        ...state, 
        selectedTopic: action.topic,
        currentScreen: 'loading',
        currentQuiz: null,
        quizResult: null,
        aiFeedback: null,
        error: null 
      };
    
    case 'SET_LOADING':
      return { ...state, isLoading: action.isLoading };
    
    case 'SET_QUIZ':
      return { 
        ...state, 
        currentQuiz: action.quiz,
        currentScreen: 'quiz',
        isLoading: false,
        error: null 
      };
    
    case 'SET_QUIZ_RESULT':
      return { 
        ...state, 
        quizResult: action.result,
        currentScreen: 'results' 
      };
    
    case 'SET_AI_FEEDBACK':
      return { ...state, aiFeedback: action.feedback };
    
    case 'SET_ERROR':
      return { 
        ...state, 
        error: action.error,
        isLoading: false,
        currentScreen: action.error ? 'topic-selection' : state.currentScreen
      };
    
    case 'RESET_QUIZ':
      return {
        ...state,
        currentQuiz: null,
        quizResult: null,
        aiFeedback: null,
        currentScreen: 'topic-selection',
        error: null
      };
    
    case 'RESET_APP':
      return { ...initialState };
    
    default:
      return state;
  }
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const startQuiz = (topic: Topic) => {
    dispatch({ type: 'SELECT_TOPIC', topic });
  };

  const completeQuiz = (result: QuizResult) => {
    dispatch({ type: 'SET_QUIZ_RESULT', result });
  };

  const resetQuiz = () => {
    dispatch({ type: 'RESET_QUIZ' });
  };

  const resetApp = () => {
    dispatch({ type: 'RESET_APP' });
  };

  const value: AppContextType = {
    state,
    dispatch,
    startQuiz,
    completeQuiz,
    resetQuiz,
    resetApp,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};