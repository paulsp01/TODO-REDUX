
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

const addTodo = async (title, description) => {
  return axios.post(
    `${BASE_URL}/todos/create`,
    { title, description },
    { withCredentials: true }
  );
};

const getAllTodos = async () => {
  return axios.get(
    `${BASE_URL}/todos/get-todos`,
    { withCredentials: true }
  );
};

const getTodoById = async (todoId) => {
  return axios.get(
    `${BASE_URL}/todos/${todoId}`,
    { withCredentials: true }
  );
};

const updateTodo = async (todoId, data) => {
  return axios.patch(
    `${BASE_URL}/todos/${todoId}`,
    data,
    { withCredentials: true }
  );
};

const deleteTodo = async (todoId) => {
  return axios.delete(
    `${BASE_URL}/todos/${todoId}`,
    { withCredentials: true }
  );
};

const deleteAllTodos = async () => {
  return axios.delete(
    `${BASE_URL}/todos/delete-all`,
    { withCredentials: true }
  );
};

export {
  addTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
  deleteAllTodos
};
