import axios from "axios"; 
const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const TODOS_API = `${HTTP_SERVER}/lab6/todos`;

export const findAll = async () => {
  const response = await axiosWithCredentials.get(TODOS_API);
  return response.data; 
}

export const findCompleted = async (completed: boolean) => {
  const response = await axiosWithCredentials.get(`${TODOS_API}?completed=${completed}`);
  return response.data;
}

export const createTodo = async (todo: any) => {
  const response = await axiosWithCredentials.post(`${TODOS_API}`, todo); 
  return response.data;
}