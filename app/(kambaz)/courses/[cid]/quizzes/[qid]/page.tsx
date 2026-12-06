"use client"

import { useParams, useRouter} from "next/navigation";
import { useAccountContext } from "@/app/(kambaz)/account/AccountContext";
import dateToString from "../date";
import { FaPencilAlt } from "react-icons/fa";
import { totalPoints } from "@/app/(kambaz)/utils/points";
import { useEffect, useState } from "react";
import * as client from "../client";
import { Quiz } from "@/app/(kambaz)/store/quizzesStore";
import TakeQuiz from "./TakeQuiz";

function DetailRow({ label, value }: { label: string, value: string | number }) {
  return (
    <>
      <dt className="text-right font-semibold">{label}</dt> 
      <dd className="ms-3">{value}</dd>
    </>
  );
}

function StudentQuizDetails({ label, value }: { label: string, value: string | number }) {
  return (
    <div className="text-lg">
      <span className="font-semibold">{label}</span> {value}
    </div>
  )
}

export default function QuizDetails() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const { cid, qid } = useParams<{ cid: string, qid: string}>();
  const quiz = quizzes.find((q) => q._id === qid); 
  const { currentUser } = useAccountContext(); 
  const isFaculty = currentUser?.role === "FACULTY"; 
  const [canAttemptAgain, setCanAttemptAgain] = useState(false);
  const [mostRecentAttempt, setMostRecentAttempt] = useState<{_id: string, score: string} | null>(null);
  const router = useRouter();
  const boolToHtml = (b?: boolean) => b ? "Yes" : "No";
  const fetchQuizzes = async () => {
        const quizzes = await client.findAllQuizzes(); 
        setQuizzes(quizzes); 
      }; 
  useEffect(() => {
    fetchQuizzes(); 
  }, []);
  const onCreateAttempt = async () => {
    if (!currentUser) return false;
    const newAttempt = await client.createAttempt({
      quiz: quiz?._id, 
      student: currentUser._id, 
      answers: {}, 
      submitted: false, 
    });
    return newAttempt;
  }; 
  const takeMoreAttempts = async () => {
    if (!currentUser?._id || !quiz?._id) return false;
    const attempts = await client.findAttemptsByStudentId(currentUser._id); 
    let quizAttempts = (attempts ?? []).filter((a: { quiz: string; submitted: boolean }) => (String(a.quiz) === String(quiz?._id)) && a.submitted === true); 
    quizAttempts = [...quizAttempts].sort((a, b) => (a.submittedAt ?? "").localeCompare(b.submittedAt ?? "")); 
    setMostRecentAttempt(quizAttempts.at(-1) ?? null);
    if (quiz.multipleAttempts) {
      return (quiz.howManyAttempts ?? 0) > quizAttempts.length;
    }
    return quizAttempts.length === 0;
  };
  useEffect(() => {
    const checkAttempts = async () => {
      const canTakeAgain = await takeMoreAttempts(); 
      setCanAttemptAgain(canTakeAgain); 
    }; 
    if (quiz && currentUser?._id && !isFaculty) {
      checkAttempts(); 
    };
  }, [currentUser?._id, quiz, isFaculty]);
  const attemptAgain = async () => {
    const canTakeAgain = await takeMoreAttempts(); 
    setCanAttemptAgain(canTakeAgain);
    if (canTakeAgain) {
      const attempt = await onCreateAttempt(); 
      router.push(`/courses/${cid}/quizzes/${qid}/studentQuiz/${attempt._id}`)
    }
  };
  if (!quiz) return <div>Quiz not found</div>;
  const availableDate = new Date(quiz.available); 
  const dueDate = new Date(quiz.due); 
  const untilDate = new Date(quiz.until); 
  const points = totalPoints(quiz.questions);
  const current = new Date(); 
  const isClosed = untilDate < current;
  const isAvailable = availableDate <= current; 
  console.log({
  isAvailable,
  isClosed,
  canAttemptAgain,
  multipleAttempts: quiz.multipleAttempts,
  howManyAttempts: quiz.howManyAttempts,
  mostRecentAttempt
});
  return (
    <div>
      <h1>{quiz.title}</h1> 
      {isFaculty ? (
      <>
        <dl className="grid grid-cols-[max-content_1fr] gap-x-0 gap-y-2">
          <DetailRow label="Quiz Type" value={quiz.quizType} />
          <DetailRow label="Points" value={points} />
          <DetailRow label="Assignment Group" value={quiz.assignmentGroup} />
          <DetailRow label="Shuffle Answers" value={boolToHtml(quiz.shuffleAnswers)} />
          <DetailRow label="Time Limit" value={quiz.timeLimit + " Minutes"} />
          <DetailRow label="Multiple Attempts" value={boolToHtml(quiz.multipleAttempts)} />
          <DetailRow label="How Many Attempts" value={quiz.howManyAttempts} />
          <DetailRow label="Show Correct Answers" value={quiz.showCorrectAnswers} />
          <DetailRow label="Access Code" value={quiz.accessCode} />
          <DetailRow label="One Question at a Time" value={boolToHtml(quiz.oneQuestionAtATime)} />
          <DetailRow label="Webcam Required" value={boolToHtml(quiz.webcamRequired)} />
          <DetailRow label="Lock Questions After Answering" value={boolToHtml(quiz.lockQuestionsAfterAnswering)} />
        </dl>
        <table className="w-[800px] border-collapse text-left">
          <thead className="border-b-1 border-gray-400">
            <tr>
              <th>
                Due
              </th>
              <th>
                For
              </th>
              <th>
                Available from
              </th>
              <th>
                Until
              </th>
            </tr>
          </thead>
          <tbody className="border-b-1 border-gray-400">
            <tr>
              <td className="py-3 pr-15">
                {dateToString(dueDate)}
              </td>
              <td className="py-3 pr-15">
                Everyone
              </td>
              <td className="py-3 pr-15">
                {dateToString(availableDate)}
              </td>
              <td className="py-3 pr-15">
                {dateToString(untilDate)}
              </td>
            </tr>
          </tbody>
        </table>
        <div className="flex items-center gap-3 mt-5">
          <button 
            className="bg-gray-50 border border-gray-300 rounded-xs text-sm text-gray-600 px-3 py-1 cursor-pointer"
            onClick={() => router.push(`/courses/${cid}/quizzes/${qid}/preview`)}
          >
            Preview
          </button>
          <button 
            className="inline-flex items-center gap-1 bg-gray-50 border border-gray-300 rounded-xs text-sm text-gray-600 px-3 py-1 cursor-pointer"
            onClick={() => router.push(`/courses/${cid}/quizzes/${qid}/edit`)}
          >
            <FaPencilAlt /> <span>Edit</span>
          </button>
        </div>
      </>
      ) : (
      <>
        <div className="w-[800px]">
          <hr />
          <div className="flex gap-10">
            <StudentQuizDetails label="Due" value={dateToString(dueDate)} />
            <StudentQuizDetails label="Points" value={totalPoints(quiz.questions)} />
            <StudentQuizDetails label="Questions" value={quiz.questions.length} />
            <StudentQuizDetails label="Score" value={mostRecentAttempt?.score ?? "Not started"} /> 
            <StudentQuizDetails label="Attempts" value={quiz.howManyAttempts} />
          </div>
          <div className="flex gap-15">
            <StudentQuizDetails label="Available" value={`${dateToString(availableDate)} - ${dateToString(untilDate)}`} />
            <StudentQuizDetails label="Time Limit" value={quiz.timeLimit + " Minutes"} /> 
          </div>
          <hr />
        </div>
        <div className="w-[800px] flex justify-center">
           {/* button shouldnt appear if it's past the due date */}
          {(isAvailable && !isClosed && canAttemptAgain) && (
            <button 
              className="bg-red-700 border border-red-800 rounded-xs text-sm text-white px-3 py-1 cursor-pointer"
              onClick={() => attemptAgain()}
            >
              Take the Quiz
            </button>
          )} 
        </div>
        {(mostRecentAttempt && (
          <div>
            <h2 className="font-normal ms-5">Attempt History</h2>
            <TakeQuiz quiz={quiz} attemptId={mostRecentAttempt?._id}/>
          </div>
        ))}
      </>
      )}
    </div>
  );
}