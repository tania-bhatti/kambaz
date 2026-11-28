"use client"

import Link from "next/link";
import { useParams, useRouter} from "next/navigation";
import { useState } from "react"; 
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineCalendarMonth } from "react-icons/md";
import { Question, Quiz, useQuizzesStore } from "@/app/(kambaz)/store/quizzesStore";
import { GoPlus } from "react-icons/go";
import QuestionEditor from "./QuestionEditor";

export default function QuizQuestionsEditor({ form, setForm }: {
  form: Quiz, setForm: (quiz: Quiz) => void }) {
  const { cid, qid } = useParams<{ cid: string, qid: string }>(); 
  const router = useRouter(); 
  if (!form) return <div>Quiz not found</div>; 
  const questions = form.questions ?? []; 
  const addQuestion = () => 
    setForm({...form, questions: [...questions, {
            _id: crypto.randomUUID(), type: "MC", title: "New Question", points: 0, question: "", choices: [], answer: true, answers: [], editing: true, isNew: true,
      }]}); 
  const updateQuestion = (q: Question) => 
    setForm({...form, questions: questions.map((a) => a._id === q._id ? q : a)});

  const deleteQuestion = (id: string) => 
    setForm({...form, questions: questions.filter(a => a._id !== id)});

  return (
    <div>
      <div className="flex flex-col items-center justify-center">
        {questions.map((q) => 
          <div key={q._id}>
            <QuestionEditor key={q._id} question={q} updateQuestion={updateQuestion} deleteQuestion={deleteQuestion} />
          </div>)}
        <button 
          onClick={() => addQuestion()}
          className="flex items-center justify-center gap-1 rounded border px-3 py-2 border-gray-300 bg-gray-100 text-black no-underline"
        >
          <GoPlus /> New Question
        </button>
      </div>
    </div>
  )

}