"use client"
import { useState } from "react"; 
import { Question, Quiz, useQuizzesStore } from "@/app/(kambaz)/store/quizzesStore";
import { IoIosArrowDown } from "react-icons/io";
import MultipleChoiceItem from "./MultipleChoiceItem";
import { FaPencilAlt } from "react-icons/fa";
import { BsTrash3 } from "react-icons/bs";
import TrueFalseItem from "./TrueFalseItem";
import FillInBlankItem from "./FillInBlankItem";

export default function QuestionEditor({ question, updateQuestion, deleteQuestion }: {
  question: Question,
  updateQuestion: (q: Question) => void,
  deleteQuestion: (id: string) => void }) {
  const [form, setForm] = useState(question); 
  const update = () => {
    updateQuestion({...form, editing: false, isNew: false});
  }
  const cancel = () => {
    if (question.isNew) {
      deleteQuestion(question._id);
    }
    else {
      setForm(question);
      updateQuestion({...question, editing: false});
    }
  }
  const note: Record<Question["type"], string> = {
    MC: "Enter your question and multiple answers, then select the one correct answer.", 
    TF: "Enter your question text, then select if True or False is the correct answer.", 
    FIB: "Enter your question text, then define all possible correct answers from the blank. Students will see the question folloed by a small box to type their answer."
  }
  const questionType = form.type === "MC" ? "Multiple Choice" : form.type === "TF" ? "True/False" : "Fill In The Blank";
  return (
    <div className="mb-10">
      {question.editing ? (<>
        <div className="flex items-center gap-2">
          <input
            id="wd-question-title"
            className="rounded-xs border border-gray-300 py-2 pl-2 w-[150px] text-sm"
            value={form.title}
            onChange={(e) => setForm({...form, title: e.target.value})}
          />
          <div className="relative">
            <select 
              id="wd-quiz-type" 
              className="appearance-none rounded-xs border border-gray-300 py-2 pl-2 w-[250px] text-sm"
              value={form.type}
              onChange={(e) => setForm({...form, type: e.target.value as Question["type"]})}
            >
              <option value="MC">Multiple Choice</option>
              <option value="TF">True/False</option>
              <option value="FIB">Fill In The Blank</option>
            </select>
            <IoIosArrowDown size={25} className="absolute right-1 top-1.5"/>
          </div>
          <div>
            <label htmlFor="wd-points">pts:</label>
            <input 
              id="wd-points"
              type="number"
              value={form.points}
              className="ms-1 w-[70px] px-2 py-2 border rounded-xs border-gray-300"
              onChange={(e) => setForm({...form, points: Number(e.target.value)})}
            />
          </div>
        </div>
        <hr />
        <p>{note[form.type]}</p>
        <h4>Question: </h4> 
        <div>
          <textarea
            id="wd-description"
            className="ps-3 pt-6 w-[600px] rounded-xs border border-gray-300 text-sm"
            value={form.question} 
            onChange={(e) => setForm({...form, question: e.target.value})}
          >
          </textarea>
        </div>
        <h4>Answers:</h4>
        {form.type === "MC" && 
          <MultipleChoiceItem question={form} onChange={setForm}/>
        }
        {form.type === "TF" && 
          <TrueFalseItem question={form} onChange={setForm}/>
        }
        {form.type === "FIB" && 
          <FillInBlankItem question={form} onChange={setForm}/>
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
            id="wd-update" 
            onClick={update}
            className="rounded border px-3 py-2 ms-2 border-red-700 bg-red-700 text-white no-underline"
          >
            Update Question
          </button>
        </div>
      </>) : (
        <div className="px-3 gap-5 flex items-center w-[600px] border rounded-xs border-gray-100"> 
          <p>{form.title}</p>
          <p>|</p>
          <p>{questionType}</p>
          <p>|</p>
          <p>{form.points} points</p>
          <div className="ml-auto">
            <button
              className="bg-transparent border border-transparent"
              onClick={() => updateQuestion({...question, editing: true})}
            >
              <FaPencilAlt size={15} />
            </button>
            <button
              className="bg-transparent border border-transparent"
              onClick={() => deleteQuestion(question._id)}
            >
              <BsTrash3 size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}