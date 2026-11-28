"use client" 
import { Question } from "@/app/(kambaz)/store/quizzesStore";
import { BsTrash3 } from "react-icons/bs";
import { FaLongArrowAltRight } from "react-icons/fa";
import { GoPlus } from "react-icons/go";

export default function MultipleChoiceItem({question, onChange} : {
  question: Question, 
  onChange: (question: Question) => void
}) {
  const updateChoice = (id: string, text: string) => 
    onChange({
      ...question, 
      choices: question.choices.map((c) => (c._id === id ? {...c, text} : c)),
    });
  const addChoice = () => 
    onChange({
      ...question, 
      choices: [...question.choices, {_id: crypto.randomUUID(), text: "", correct: false}],
    });
  const removeChoice = (id: string) => 
    onChange({
      ...question, 
      choices: question.choices.filter((c) => c._id !== id),
    }); 
  const markCorrect = (id: string) => 
    onChange({
      ...question, 
      choices: question.choices.map((c) => ({...c, correct: c._id === id})), 
    });
  return (
    <div>
      {question.choices.map((c) => (
        <div key={c._id} className="flex items-center mb-10">
          <button 
            className={`bg-transparent border border-transparent ${c.correct ? "text-green-600" : "text-black"}`}
            onClick={() => markCorrect(c._id)}>
            <FaLongArrowAltRight size={25} />
          </button>
          <div className="flex items-center gap-1">
            <label 
              htmlFor={`wd-possible-answer-${c._id}`}
              className={`${c.correct ? "text-green-600 me-1.5" : "text-black"}`}
            >
              {c.correct ? (
                <>
                  Correct Answer
                </>
              ) : (
                "Possible Answer"
              )}
            </label>
            <textarea
              value={c.text}
              id={`wd-possible-answer-${c._id}`}
              className="rounded-xs border border-gray-300 py-2 pl-2 w-[300px] h-[40px] text-sm"
              onChange={(e) => updateChoice(c._id, e.target.value)}
            >
            </textarea>
          </div>
          <button 
            className="bg-transparent border border-transparent"
            onClick={() => removeChoice(c._id)}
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
  )
}