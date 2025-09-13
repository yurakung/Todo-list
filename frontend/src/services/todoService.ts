import axios from 'axios';

const API_URL = 'http://localhost:5000/api/todos';

export const getTodos = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const createTodo = async (title: string) => {
  const res = await axios.post(API_URL, { title });
  return res.data;
};

export const updateTodo = async (id: number, completed: boolean) => {
  const res = await axios.put(`${API_URL}/${id}`, { completed });
  return res.data;
};

export const deleteTodo = async (id: number) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};
