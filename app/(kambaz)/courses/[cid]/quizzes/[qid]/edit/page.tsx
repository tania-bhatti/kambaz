"use client" 

import { useParams, useRouter} from "next/navigation";
import QuizDetailsEditor from "./QuizDetailsEditor";
import { MdBlock } from "react-icons/md";
import { IoIosCheckmarkCircle } from "react-icons/io";
import QuizQuestionsEditor from "./QuizQuestionsEditor";
import { useEffect, useState } from "react";
import { totalPoints } from "@/app/(kambaz)/utils/points";
import { findAllQuizzes, updateQuiz } from "../../client";
import { Quiz } from "@/app/(kambaz)/store/quizzesStore";

export default function QuizEditor() {
  const { cid, qid } = useParams<{ cid: string, qid: string}>();
  const [quizzes, setQuizzes] = useState<Quiz[]>([]); 
  const fetchQuizzes = async () => {
    const quizzes = await findAllQuizzes(); 
    setQuizzes(quizzes); 
  }; 
  useEffect(() => {
    fetchQuizzes(); 
  }, []);
  const router = useRouter(); 
  const quiz = quizzes.find((q) => q._id === qid); 
  useEffect(() => {
    if (quiz) {
      setForm(quiz); 
    }
  }, [quiz]);
  const [openQuizDetails, setOpenQuizDetails] = useState(true);
  const [openQuizQuestions, setOpenQuizQuestions] = useState(false);
  const [form, setForm] = useState<Quiz | undefined>(undefined);
  if (!quiz || !form) return <div>Quiz not found</div>;
  const points = totalPoints(form.questions);
  const save = async () => {
    await updateQuiz(form);
    router.push(`/courses/${cid}/quizzes/${qid}`);
  };
  const cancel = () => router.push(`/courses/${cid}/quizzes`);
  
  return (
    <div className="w-[600px] mt-5 ms-5">
      <div className="flex items-center justify-end gap-4 mb-3">
        <span className="text-lg text-gray-700">Points {points}</span>

        {quiz.published
          ? <div className="flex items-center gap-1 text-green-700 font-semibold">
              <IoIosCheckmarkCircle className="shrink-0 size-5" />
              <span>Published</span>
            </div>
          : <div className="flex items-center gap-1 text-gray-500 font-semibold">
              <MdBlock className="shrink-0 size-5" />
              <span>Not Published</span>
            </div>
        }
      </div>
      <hr />
      <div className="flex border-b border-gray-300 mb-5">
        <button
          id="wd-quiz-details"
          type="button"
          className={`px-3 py-2 ${openQuizDetails ? "relative z-10 -mb-px bg-white border rounded-xs border-gray-300 border-b-white" : "bg-white border border-transparent text-red-700"}`}
          onClick={() => {
            setOpenQuizDetails(true); 
            setOpenQuizQuestions(false);
          }}
        >
          Details 
        </button>
        <button
          id="wd-quiz-questions"
          type="button"
          className={`px-3 py-2 ${openQuizQuestions ? "relative z-10 -mb-px bg-white border rounded-xs border-gray-300 border-b-white" : "bg-white border border-transparent text-red-700"}`}
          onClick={() => {
            setOpenQuizDetails(false); 
            setOpenQuizQuestions(true);
          }}
        >
          Questions
        </button>
      </div>
      {openQuizDetails && 
        <QuizDetailsEditor quiz={quiz} form={form} setForm={setForm}/>
      }
      {openQuizQuestions && 
        <QuizQuestionsEditor form={form} setForm={setForm}/>
      }
      <div>
        <button 
          type="button" 
          id="wd-cancel" 
          onClick={cancel}
          className="rounded border px-3 py-2 border-gray-300 bg-gray-100 text-black no-underline"
        >
          Cancel
        </button>
        <button 
          type="button" 
          id="wd-save" 
          onClick={save}
          className="rounded border px-3 py-2 ms-2 border-red-700 bg-red-700 text-white no-underline"
        >
          Save
        </button>
      </div>
    </div>
  );
}