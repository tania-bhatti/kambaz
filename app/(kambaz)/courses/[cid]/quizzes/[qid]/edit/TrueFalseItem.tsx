"use client" 
import { Question } from "@/app/(kambaz)/store/quizzesStore";
import { FaLongArrowAltRight } from "react-icons/fa";

export default function TrueFalseItem({question, onChange} : {
  question: Question, 
  onChange: (question: Question) => void
}) {
  return(
    <div className="mb-3">
      <input 
        type="radio"
        id={`wd-true-${question._id}`}
        name={`wd-tf-${question._id}`}
        checked={question.answer === true}
        className="sr-only"
        onChange={() => onChange({...question, answer: true})}
      />
      <label 
        htmlFor={`wd-true-${question._id}`}
        className={`font-semibold text-lg ${question.answer ? "text-green-600" : ""}`}
      >
        <FaLongArrowAltRight size={25} className={question.answer ? "" : "invisible"}/> True
      </label>
      <br />
      <input 
        type="radio"
        id={`wd-false-${question._id}`}
        name={`wd-tf-${question._id}`}
        checked={question.answer === false}
        className="sr-only"
        onChange={() => onChange({...question, answer: false})}
      />
      <label 
        htmlFor={`wd-false-${question._id}`}
        className={`font-semibold text-lg ${!question.answer ? "text-green-600" : ""}`}
      >
        <FaLongArrowAltRight size={25} className={!question.answer ? "" : "invisible"}/> False
      </label>
    </div>
  )
}