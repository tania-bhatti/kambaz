import { Question } from "../store/quizzesStore";

export function isCorrect(question: Question, answer: string | boolean | undefined) {
  if (answer === undefined) {
    return false;
  }; 
  if (question.type === "MC") {
    const found = question.choices.find((c) => c._id === answer && c.correct === true); 
    return found === undefined ? false : true;
  };
  if (question.type === "TF") {
    if (question.answer === answer) {
      return true
    }
    return false;
  };
  if (question.type === "FIB") {
    if (typeof answer !== "string") {
      return false; 
    }
    const ans = answer.trim().toLowerCase(); 
    if (ans === "") {
      return false; 
    }
    const found = question.answers.find((a) => a.trim().toLowerCase() === ans); 
    return found === undefined ? false : true;
  }
  return false; 
}