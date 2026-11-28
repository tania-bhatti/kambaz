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
  addQuiz: (quiz: Partial<Omit<Quiz, "_id">> & { title: string; course: string; quiz?: string }) => string;
  deleteQuiz: (quizId: string) => void; 
  updateQuiz: (quiz: Quiz) => void; 
  publishQuiz: (quizId: string) => void; 
  // addQuestion: (quizId: string) => void; 
  // updateQuestion: (quizId: string, question: Question) => void;
  // deleteQuestion: (quizId: string, question: Question) => void;
};

export const useQuizzesStore = create<QuizzesStore>((set) => ({
  quizzes: quizzesJson as Quiz[], 
  addQuiz: (quiz) => {
    const id = crypto.randomUUID(); 
    set((state) => ({
      quizzes: [
        ...state.quizzes, 
        {
          _id: id,
          points: 0,
          numQuestions: 0,
          available: today,
          due: today,
          until: today,
          published: false,
          description: "",
          quizType: "Graded Quiz",
          assignmentGroup: "Quizzes",
          shuffleAnswers: true,
          timeLimit: 20,
          multipleAttempts: false,
          howManyAttempts: 1,
          showCorrectAnswers: "After due date",
          accessCode: "",
          oneQuestionAtATime: true,
          webcamRequired: false,
          lockQuestionsAfterAnswering: false, 
          questions: [],
          ...quiz,
        },
      ],
    })); 
    return id; 
  }, 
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
  // addQuestion: (quizId) => 
  //   set((state) => ({
  //     quizzes: state.quizzes.map((q) => 
  //       q._id !== quizId ? q: {
  //         ...q, 
  //         questions: [...(q.questions ?? []), {
  //           _id: crypto.randomUUID(), type: "MC", title: "New Question", points: 0, question: "", choices: [], answer: true, answers: [], editing: true, isNew: true,
  //         }],
  //       }),
  //   })),
  // updateQuestion: (quizId, question) => 
  //   set((state) => ({
  //     quizzes: state.quizzes.map((q) => 
  //       q._id !== quizId ? q : {
  //         ...q, 
  //         questions: (q.questions ?? []).map((a) => 
  //           a._id === question._id ? question : a
  //         ),
  //       }),
  //   })),
  // deleteQuestion: (quizId, question) => 
  //   set((state) => ({
  //     quizzes: state.quizzes.map((q) => 
  //       q._id !== quizId ? q : {
  //         ...q, 
  //         questions: (q.questions ?? []).filter((a) => 
  //           a._id !== question._id
  //         ),
  //       }),
  //   })), 
}));