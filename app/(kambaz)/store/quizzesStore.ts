"use client"

import { create } from "zustand"; 
import quizzesJson from "../database/quizzes.json"; 

const today = new Date().toISOString().slice(0, 16);

export type Question = {
  _id: string; 
  type: "MC" | "TF" | "FIB"; 
  title: string; 
  points: number; 
  question: string; 
  choices: {_id: string; text: string; correct: boolean}[]; 
  answer: boolean; 
  answers: string[]; 
  editing: boolean; 
  isNew?: boolean;
};

export type Quiz = {
  _id: string; 
  title: string; 
  course: string; 
  points: number; 
  numQuestions: number;
  available: string; 
  due: string; 
  until: string; 
  published: boolean;
  description: string;
  quizType: string;
  assignmentGroup: string;
  shuffleAnswers: boolean;
  timeLimit: number;
  multipleAttempts: boolean;
  howManyAttempts: number;
  showCorrectAnswers: string;
  accessCode: string;
  oneQuestionAtATime: boolean;
  webcamRequired: boolean;
  lockQuestionsAfterAnswering: boolean;
  questions: Question[];
};

type QuizzesStore = {
  quizzes: Quiz[];
  addQuiz: (quiz: Quiz) => void;
  deleteQuiz: (quizId: string) => void; 
  updateQuiz: (quiz: Quiz) => void; 
  publishQuiz: (quizId: string) => void; 
  setQuizzes: (quizzes: Quiz[]) => void,
};

export const useQuizzesStore = create<QuizzesStore>((set) => ({
  quizzes: quizzesJson as Quiz[], 
  addQuiz: (quiz) => 
    set((state) => ({
      quizzes: [...state.quizzes, quiz]
    })), 
  deleteQuiz: (quizId) => 
    set((state) => ({
      quizzes: state.quizzes.filter((q) => q._id !== quizId),
    })), 
  updateQuiz: (quiz) => 
    set((state) => ({
      quizzes: state.quizzes.map((q) => (q._id === quiz._id ? quiz : q)),
    })),
  publishQuiz: (quizId) => 
    set((state) => ({
      quizzes: state.quizzes.map((q) => (q._id === quizId ? {...q, published: !q.published} : q)),
    })), 
  setQuizzes: (quizzes) => set({ quizzes }),
}));