
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todos: [],
  filter: "all",
  loading: false,
  error: null
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,

  reducers: {

    setTodos: (state, action) => {
      state.todos = action.payload;
    },

    addTask: (state, action) => {
      state.todos.push(action.payload);
    },

    deleteTask: (state, action) => {
      state.todos = state.todos.filter(
        (todo) => todo._id !== action.payload
      );
    },

    deleteAll: (state) => {
      state.todos = [];
    },

    editTask: (state, action) => {
      const todo = state.todos.find(
        (item) => item._id === action.payload._id
      );

      if (todo) {
        todo.title = action.payload.title;
        todo.description = action.payload.description;
      }
    },

    toggleComplete: (state, action) => {
      const todo = state.todos.find(
        (item) => item._id === action.payload._id
      );

      if (todo) {
        todo.completed = action.payload.completed;
      }
    },

    setFilter: (state, action) => {
      state.filter = action.payload;
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    setError: (state, action) => {
      state.error = action.payload;
    }
  }
});

export const {setTodos,addTask,deleteTask,deleteAll,editTask,toggleComplete,setFilter,setLoading,setError} = todoSlice.actions;

export default todoSlice.reducer;
