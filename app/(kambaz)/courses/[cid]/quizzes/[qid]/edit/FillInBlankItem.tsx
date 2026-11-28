"use client" 
import { Question } from "@/app/(kambaz)/store/quizzesStore";
import { BsTrash3 } from "react-icons/bs";
import { FaLongArrowAltRight } from "react-icons/fa";
import { GoPlus } from "react-icons/go";

export default function FillInBlankItem({question, onChange} : {
  question: Question, 
  onChange: (question: Question) => void
}) {
  const updateChoice = (index: number, text: string) => 
    onChange({
      ...question, 
      answers: question.answers.map((a, i) => (i === index ? text : a)),
    });
  const addChoice = () => 
    onChange({
      ...question, 
      answers: [...question.answers, ""],
    });
  const removeChoice = (index: number) => 
    onChange({
      ...question, 
      answers: question.answers.filter((_, i) => i !== index),
    }); 
  return (
    <div>
      {question.answers.map((a, i) => (
        <div key={i} className="flex items-center mb-10">
          <div className="flex items-center gap-1">
            <label 
              htmlFor={`wd-answer-${question._id}-${i}`}
            >
              Possible Answer
            </label>
            <textarea
              value={a}
              id={`wd-answer-${question._id}-${i}`}
              className="rounded-xs border border-gray-300 py-2 pl-2 w-[300px] h-[40px] text-sm"
              onChange={(e) => updateChoice(i, e.target.value)}
            >
            </textarea>
          </div>
          <button 
            className="bg-transparent border border-transparent"
            onClick={() => removeChoice(i)}
          >
            <BsTrash3 />
          </button>
        </div>
      ))}
      <button 
        onClick={addChoice}
        className="ml-auto text-red-700 flex items-center justify-center bg-transparent border border-transparent text-[15px]"
      >
        <GoPlus /> Add Answer
      </button>
    </div>
  );
}