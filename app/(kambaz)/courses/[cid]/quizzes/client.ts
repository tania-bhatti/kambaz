import axios from "axios"; 
const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const QUIZ_API = `${HTTP_SERVER}/api/quizzes`;
const ATTEMPTS_API = `${HTTP_SERVER}/api/attempts`;

export const findAllQuizzes = async () => {
  const response = await axiosWithCredentials.get(QUIZ_API);
  return response.data;
};

export const findQuizById = async (id: string) => {
  const response = await axiosWithCredentials.get(`${QUIZ_API}/${id}`);
  return response.data; 
}; 

export const createQuiz = async (quiz: any) => {
  const response = await axiosWithCredentials.post(`${QUIZ_API}`, quiz);
  return response.data;
}

export const deleteQuiz = async (quizId: string) => {
  const response = await axiosWithCredentials.delete(`${QUIZ_API}/${quizId}`);
  return response.data;
}

export const updateQuiz = async (quiz: any) => {
  const response = await axiosWithCredentials.put(`${QUIZ_API}/${quiz._id}`, quiz,); 
  return response.data; 
}

export const findAllAttempts = async () => {
  const response = await axiosWithCredentials.get(ATTEMPTS_API); 
  return response.data; 
}

export const findAttemptById = async (attemptId: string) => {
  const response = await axiosWithCredentials.get(`${ATTEMPTS_API}/${attemptId}`); 
  return response.data; 
}

export const findAttemptsByQuizId = async (quizId: string) => {
  const response = await axiosWithCredentials.get(`${ATTEMPTS_API}/quiz/${quizId}`);
  return response.data; 
}; 

export const findAttemptsByStudentId = async (studentId: string) => {
  const response = await axiosWithCredentials.get(`${ATTEMPTS_API}/student/${studentId}`);
  return response.data; 
}; 

export const createAttempt = async (attempt: any) => {
  const response = await axiosWithCredentials.post(`${ATTEMPTS_API}`, attempt);
  return response.data;
};

export const updateAttempt = async (attempt: any) => {
  const response = await axiosWithCredentials.put(`${ATTEMPTS_API}/${attempt._id}`, attempt); 
  return response.data; 
};
