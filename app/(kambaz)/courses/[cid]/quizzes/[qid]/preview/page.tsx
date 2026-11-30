"use client"

import { useQuizzesStore } from "@/app/(kambaz)/store/quizzesStore";
import { useParams, useRouter } from "next/navigation";
import dateToString from "../../date";
import { PiWarningCircle } from "react-icons/pi";
import { FaPencilAlt } from "react-icons/fa";
import PreviewItem from "./PreviewItem";
import { useState } from "react";
import { isCorrect } from "@/app/(kambaz)/utils/grading";

export default function QuizPreview() {
  const router = useRouter();
  const { cid, qid } = useParams<{ cid: string, qid: string}>();
  const quizzes = useQuizzesStore((state) => state.quizzes); 
  const quiz = quizzes.find((q) => q._id === qid); 
  const [answers, setAnswers] = useState<Record<string, string | boolean>>({});
  const [submitted, setSubmitted] = useState(false); 
  if (!quiz) return <div>Quiz not found</div>;
  const startedDate = new Date(); 
  const score = (quiz.questions ?? []).reduce((total, question) => {
    if (isCorrect(question, answers[question._id])) {
      total += question.points;
    }
    return total;
  }, 0);
  return (
    <div className="ms-5">
      <h1>{quiz.title}</h1>
      <div className="flex items-center gap-1 px-2 rounded w-[700px] bg-[#fce8d9] text-[#b84706]">
        <PiWarningCircle size={25}/>
        <p>This is a preview of the published version of the quiz</p>
      </div>
      <p>Started: {dateToString(startedDate)}</p>
      <h2>Quiz Instructions</h2>
      <p>{quiz.description}</p>
      {submitted ? (
      <h3>Score for this quiz: {score}</h3>
      ) : (<></>)}
      <hr className="w-[700px] mr-auto ml-0 mb-8"/>
      {(quiz.questions ?? []).map((question, i) => (
        <PreviewItem 
          key={question._id}
          question={question} 
          num={i + 1}
          answer={answers[question._id]}
          submitted={submitted}
          correct={isCorrect(question, answers[question._id])}
          onChange={(val) => 
            setAnswers((prev) => ({...prev, [question._id]: val}))
          }
        />
      ))}
      {submitted === false ? (
        <div className="border border-gray-400 flex items-center gap-2 px-2 py-3 mb-10 w-[700px] justify-end">
          {/* need to add save at time */}
          {/* <p>Quiz saved at </p>  */}
          <button 
            id="wd-submit"
            className="bg-gray-50 border border-gray-300 rounded-xs text-sm text-gray-700 px-4 py-2 cursor-pointer"
            onClick={() => setSubmitted(true)}
          >
            Submit Quiz
          </button>
        </div>
      ) : (<></>)}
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