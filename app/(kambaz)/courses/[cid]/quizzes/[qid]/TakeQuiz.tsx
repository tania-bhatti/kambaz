"use client"

import dateToString from "../date";
import QuestionItem from "./Questionitem";
import { useEffect, useState } from "react";
import { isCorrect } from "@/app/(kambaz)/utils/grading";
import { Quiz } from "@/app/(kambaz)/store/quizzesStore";
import { totalPoints } from "@/app/(kambaz)/utils/points";
import { useAccountContext } from "@/app/(kambaz)/account/AccountContext";
import { updateAttempt } from "../client";
import * as client from "../client";

export default function TakeQuiz({quiz, attemptId} : {quiz: Quiz, attemptId?: string}) {
  const [answers, setAnswers] = useState<Record<string, string | boolean>>({});
  const [submitted, setSubmitted] = useState(false); 
  const [startedDate] = useState(() => new Date()); 
  const { currentUser } = useAccountContext(); 
  const isStudent = currentUser?.role === "STUDENT"; 
  const score = (quiz.questions ?? []).reduce((total, question) => {
    if (isCorrect(question, answers[question._id])) {
      total += question.points;
    }
    return total;
  }, 0);
  const submitQuiz = async () => {
    if (attemptId) {
      await updateAttempt({
      _id: attemptId, 
      answers: answers, 
      score: score, 
      submitted: true,
      submittedAt: new Date().toISOString(),
    });
    }
    setSubmitted(true);
  }
  const onShowRecentAttempt = async () => {
    let attempt; 
    if (attemptId) {
      attempt = await client.findAttemptById(attemptId); 
      setAnswers(attempt?.answers ?? {});
      setSubmitted(!!attempt.submitted);
    };
  };
  useEffect(() => {
    onShowRecentAttempt();
  }, [attemptId])
  if (!quiz) return <div>Quiz not found</div>;
  return (
    <div className="ms-5">
      <p>Started: {dateToString(startedDate)}</p>
      <h2>Quiz Instructions</h2>
      <p>{quiz.description}</p>
      {submitted ? (
      <h3>Score for this quiz: {score} out of {totalPoints(quiz.questions)}</h3>
      ) : (<></>)}
      <hr className="w-[700px] mr-auto ml-0 mb-8"/>
      {(quiz.questions ?? []).map((question, i) => (
        <QuestionItem 
          key={question._id}
          question={question} 
          num={i + 1}
          answer={answers[question._id]}
          submitted={submitted}
          correct={isCorrect(question, answers[question._id])}
          onChange={(val: any) => 
            setAnswers((prev) => ({...prev, [question._id]: val}))
          }
        />
      ))}
      {submitted === false ? (
        <div className="border border-gray-400 flex items-center gap-2 px-2 py-3 mb-10 w-[700px] justify-end">
          <button 
            id="wd-submit"
            className="bg-gray-50 border border-gray-300 rounded-xs text-sm text-gray-700 px-4 py-2 cursor-pointer"
            onClick={() => submitQuiz()}
          >
            Submit Quiz
          </button>
        </div>
      ) : (<></>)}
    </div>
  )
}