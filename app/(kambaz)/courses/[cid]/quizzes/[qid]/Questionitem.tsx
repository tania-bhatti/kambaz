"use client";
import { Question } from "@/app/(kambaz)/store/quizzesStore";
import { CgPentagonRight } from "react-icons/cg";

export default function QuestionItem({ question, num, answer, submitted, correct, onChange }: {
  question: Question;
  num: number; 
  answer: string | boolean | undefined; 
  submitted: boolean; 
  correct: boolean; 
  onChange: (answer: string | boolean) => void 
}) {
  const green = submitted && correct; 
  const red = submitted && !correct;

  const border = green ? "border-green-500" : red ? "border-red-500" : "border-gray-400";
  const background = green ? "bg-green-100" : red ? "bg-red-100" : "bg-gray-100";
  return (
    <div className="flex mb-15">
      <CgPentagonRight className="text-gray-400" size={40}/>
      <div className={`border ${border} w-[550px]`}>
        <div className={`border-b border-gray-400 ${background} px-4 flex items-center w-[548px] h-[50px]`}>
          <h3>Question {num}</h3>
          <h3 className="ml-auto text-gray-500">{question.points} pts</h3>
        </div>
        <div className="px-5 py-8">
          <p>{question.question}</p>
          {question.type === "MC" && 
            (question.choices.map((c) => (
              <div key={c._id}> 
                <hr className="border border-gray-200" />
                <input 
                  id={`wd-mc-${question._id}-${c._id}`}
                  type="radio"
                  name={`wd-mc-${question._id}`}
                  checked={answer === c._id}
                  disabled={submitted}
                  onChange={() => onChange(c._id)}
                />
                <label 
                  htmlFor={`wd-mc-${question._id}-${c._id}`} 
                  className="ms-1"
                >
                  {c.text}
                </label>
              </div>
          )))}
          {question.type === "TF" && 
            (<div> 
              <hr className="border border-gray-200" />
              <input 
                id={`wd-true-${question._id}`}
                type="radio"
                name={`wd-true-false-${question._id}`}
                checked={answer === true}
                disabled={submitted}
                onChange={() => onChange(true)}
              />
              <label 
                htmlFor={`wd-true-${question._id}`} 
                className="ms-1"
              >
                True
              </label>
              <hr className="border border-gray-200" />
              <input 
                id={`wd-false-${question._id}`}
                type="radio"
                name={`wd-true-false-${question._id}`}
                checked={answer === false}
                disabled={submitted}
                onChange={() => onChange(false)}
              />
              <label 
                htmlFor={`wd-false-${question._id}`} 
                className="ms-1"
              >
                False
              </label>
            </div>
          )}
          {question.type === "FIB" && 
          (<div>
              <input 
                id={`wd-fib-${question._id}`}
                value={typeof answer === "string" ? answer : ""}
                disabled={submitted}
                className="rounded-xs border border-gray-400 py-2 pl-2 w-[150px] text-sm"
                onChange={(e) => onChange(e.target.value)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}