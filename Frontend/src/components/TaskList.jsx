
import React, { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";

import Edit from "./Edit";
import NoTask from "./NoTask";

import {
  deleteTask,
  toggleComplete,
} from "../redux/todoSlice";

import {
  deleteTodo,
  updateTodo,
} from "../api/todoApi.js";

const TaskList = ({ filteredTask }) => {
  const dispatch = useDispatch();

  const [isOpen, setIsOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");


  const handleToggle = async (todo) => {
    try {
      const res = await updateTodo(todo._id, {
        completed: !todo.completed,
      });

      dispatch(toggleComplete(res.data.updatedTodo));
    } catch (error) {
      console.log(
        error.response?.data?.message || error.message
      );
    }
  };

 
  const handleDelete = async (todoId) => {
    try {
      await deleteTodo(todoId);

      dispatch(deleteTask(todoId));
    } catch (error) {
      console.log(
        error.response?.data?.message || error.message
      );
    }
  };

  return (
    <>
      {filteredTask?.length > 0 ? (
        filteredTask.map((i) => (
          <div
            key={i._id}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 my-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div className="flex items-start sm:items-center gap-4 flex-1 min-w-0">
              <input
                type="checkbox"
                checked={i.completed}
                onChange={() => handleToggle(i)}
                className="w-5 h-5 mt-1 sm:mt-0 accent-emerald-500 shrink-0"
              />

              <div className="min-w-0">
                <h1 className="text-lg md:text-xl text-slate-100 uppercase font-semibold wrap-break-word">
                  {i.title}
                </h1>

                <p className="text-slate-400 capitalize wrap-break-word">
                  {i.description}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 shrink-0">
              <button
                onClick={() => {
                  setIsOpen(true);
                  setEditId(i._id);
                  setEditTitle(i.title);
                  setEditDesc(i.description);
                }}
                className="bg-blue-300/20 border border-blue-700 hover:bg-blue-600/50 p-3 rounded text-blue-300 transition"
              >
                <Pencil size={16} />
              </button>

              <button
                onClick={() => handleDelete(i._id)}
                className="bg-pink-300/20 border border-pink-700 hover:bg-pink-600/50 p-3 rounded text-pink-300 transition"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))
      ) : (
        <NoTask />
      )}

      <Edit
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        editTitle={editTitle}
        setEditTitle={setEditTitle}
        editDesc={editDesc}
        setEditDesc={setEditDesc}
        editId={editId}
      />
    </>
  );
};

export default TaskList;
