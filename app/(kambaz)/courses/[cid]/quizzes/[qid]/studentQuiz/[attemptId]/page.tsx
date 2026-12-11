"use client"

import { Quiz, useQuizzesStore } from "@/app/(kambaz)/store/quizzesStore";
import { useParams, useRouter } from "next/navigation";
import TakeQuiz from "../../takeQuiz/TakeQuiz";
import { useEffect, useState } from "react";
import { findAllQuizzes } from "../../../client";
import { useAccountContext } from "@/app/(kambaz)/account/AccountContext";

export default function StudentQuiz() {
  const router = useRouter();
  const { qid, attemptId } = useParams<{ qid: string, attemptId: string }>();
  const { currentUser } = useAccountContext(); 
  const isFaculty = currentUser?.role === "FACULTY";
  const [quizzes, setQuizzes] = useState<Quiz[]>([]); 
    const fetchQuizzes = async () => {
      const quizzes = await findAllQuizzes(); 
      setQuizzes(isFaculty ? quizzes : quizzes.filter((q: Quiz) => q.published)); 
    }; 
    useEffect(() => {
      fetchQuizzes(); 
    }, []);
  const quiz = quizzes.find((q) => q._id === qid); 
  if (!quiz) return <div>Quiz not found</div> 
  return (
    <div className="ms-5">
      <TakeQuiz quiz={quiz} attemptId={attemptId} />
    </div>
  )
}