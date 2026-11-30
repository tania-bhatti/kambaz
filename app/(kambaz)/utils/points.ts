import { Question } from "../store/quizzesStore";

export function totalPoints(questions: Question[] | undefined) {
  return (questions ?? []).reduce((total, question) => {
    return total + Number(question.points);
  }, 0);
}