import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { User, mockUser } from '../data/mockData';

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  currentAssessment: any | null;
  answers: Record<string, string>;
}

type Action =
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'SET_ASSESSMENT'; payload: any }
  | { type: 'SET_ANSWER'; payload: { questionId: string; answer: string } }
  | { type: 'CLEAR_ANSWERS' };

const initialState: AppState = {
  user: null,
  isAuthenticated: false,
  currentAssessment: null,
  answers: {},
};

const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        answers: {},
      };
    case 'SET_ASSESSMENT':
      return {
        ...state,
        currentAssessment: action.payload,
        answers: {},
      };
    case 'SET_ANSWER':
      return {
        ...state,
        answers: {
          ...state.answers,
          [action.payload.questionId]: action.payload.answer,
        },
      };
    case 'CLEAR_ANSWERS':
      return {
        ...state,
        answers: {},
      };
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
