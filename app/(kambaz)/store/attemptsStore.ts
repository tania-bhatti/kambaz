"use client"

import { create } from "zustand"; 

export type Attempt = {
  _id: string; 
  quizId: string; 
  studentId: string; 
  answers: Record<string, string | boolean>;
  score: number; 
  submitTime: string; 
}; 

type AttemptsStore = {
  attempts: Attempt[];
  addAttempt: (quizId: string, studentId: string, answers: Record<string, string | boolean>, score: number) => string;
}; 

export const useAttemptsStore = create<AttemptsStore>((set) => ({
  attempts: [],
  addAttempt: (quizId, studentId, answers, score) => {
    const id = crypto.randomUUID(); 
    set((state) => ({
      attempts: [
        ...state.attempts, 
        {
          _id: id, 
          quizId, 
          studentId, 
          answers, 
          score, 
          submitTime: new Date().toISOString(),
        },
      ]
    }));
    return id; 
  },
}));