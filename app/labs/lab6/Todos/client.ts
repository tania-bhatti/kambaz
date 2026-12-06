import axios from "axios"; 
const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const TODOS_API = `${HTTP_SERVER}/lab6/todos`;

export const findAllTodos = async () => {
  const { data } = await axios.get(TODOS_API); 
  return data; 
}; 

export const findTodosById = async (todoId: string) => {
  const { data } = await axios.get(`${TODOS_API}/${todoId}`);
  return data;
};

export const findCompletedTodos = async (completed: boolean) => {
  const { data } = await axios.get(`${TODOS_API}?completed=${completed}`);
  return data;
};

export const createTodo = async (todo: unknown) => {
  const { data } = await axiosWithCredentials.post(TODOS_API, todo); 
  return data; 
};

export const deleteTodo = async (todoId: string) => {
  const { data } = await axios.delete(`${TODOS_API}/${todoId}`); 
  return data; 
};

export const updateTodo = async (todo: {_id: string}) => {
  const { data } = await axios.put(
    `${TODOS_API}/${todo._id}`, 
    todo,
  ); 
  return data;
};
