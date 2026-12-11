"use client"

import { Quiz, useQuizzesStore } from "@/app/(kambaz)/store/quizzesStore";
import { useParams, useRouter } from "next/navigation";
import { PiWarningCircle } from "react-icons/pi";
import { FaPencilAlt } from "react-icons/fa";
import TakeQuiz from "../takeQuiz/TakeQuiz";
import { useEffect, useState } from "react";
import { findAllQuizzes } from "../../client";

export default function QuizPreview() {
  const router = useRouter();
  const { cid, qid } = useParams<{ cid: string, qid: string}>();
  const [quizzes, setQuizzes] = useState<Quiz[]>([]); 
    const fetchQuizzes = async () => {
      const quizzes = await findAllQuizzes(); 
      setQuizzes(quizzes); 
    }; 
    useEffect(() => {
      fetchQuizzes(); 
    }, []);
  const quiz = quizzes.find((q) => q._id === qid); 
  if (!quiz) return <div>Quiz not found</div>
  return (
    <div className="ms-5">
      <h1>{quiz.title}</h1>
      <div className="flex items-center gap-1 px-2 rounded w-[700px] bg-[#fce8d9] text-[#b84706]">
        <PiWarningCircle size={25}/>
        <p>This is a preview of the published version of the quiz</p>
      </div>
      <TakeQuiz quiz={quiz} />
      <button
        id="wd-edit-quiz"
        className="text-left w-[700px] bg-gray-50 border border-gray-300 rounded-xs text-sm text-gray-700 px-4 py-2 cursor-pointer"
        onClick={() => router.push(`/courses/${cid}/quizzes/${qid}/edit`)}
      >
        <FaPencilAlt size={15}/> Keep Editing This Quiz
      </button>
    </div>
  )
}