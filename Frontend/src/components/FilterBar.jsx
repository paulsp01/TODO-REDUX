import React, { useState } from "react";
import {
  Menu,
  List,
  CircleCheck,
  ClockArrowUp,
  Trash2,
} from "lucide-react";

import { useSelector,useDispatch } from 'react-redux'
import { deleteAll, setFilter, setError } from "../redux/todoSlice.js";
import { deleteAllTodos } from "../api/todoApi.js";


const FilterBar = ({totalTasks,pendingTasks,completedTasks}) => {

  let [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
 
  const filter=useSelector((state)=>state.todo.filter)
  
const dispatch=useDispatch()

  const handleDeleteAll = async () => {
    if (totalTasks.length === 0) return;
    if (!window.confirm("Delete all todos?")) return;

    setIsDeleting(true);
    try {
      await deleteAllTodos();
      dispatch(deleteAll());
    } catch (error) {
      dispatch(setError(
        error.response?.data?.message || "Unable to delete todos"
      ));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      
      <div className="hidden md:flex w-full rounded-xl bg-slate-900 p-4 text-white items-center justify-between">
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => dispatch(setFilter("all"))}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-300 ${
              filter === "all"
                ? "bg-purple-600/20 border border-purple-700"
                : "hover:bg-purple-600/20"
            }`}
          >
            <List size={16} />
            <span>All Task</span>
            <span className="bg-purple-600 px-2 py-0.5 rounded-full text-xs">
              {totalTasks.length}
            </span>
          </button>

          <button
            onClick={() => dispatch(setFilter("completed"))}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-300 ${
              filter === "completed"
                ? "bg-emerald-600/20 border border-emerald-700"
                : "hover:bg-emerald-600/20"
            }`}
          >
            <CircleCheck size={16} />
            <span>Completed</span>
            <span className="bg-emerald-600 px-2 py-0.5 rounded-full text-xs">
              {completedTasks}
            </span>
          </button>

          <button
            onClick={() => dispatch(setFilter("pending"))}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-300 ${
              filter === "pending"
                ? "bg-amber-600/20 border border-amber-700"
                : "hover:bg-amber-600/20"
            }`}
          >
            <ClockArrowUp size={16} />
            <span>Pending</span>
            <span className="bg-amber-600 px-2 py-0.5 rounded-full text-xs">
              {pendingTasks}
            </span>
          </button>
        </div>

        <button
          onClick={handleDeleteAll}
          disabled={isDeleting || totalTasks.length === 0}
          className="flex items-center gap-2 bg-slate-700 hover:bg-red-600 transition-all duration-300 px-4 py-2 rounded-md disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Trash2 size={16} />
          <span>{isDeleting ? "Deleting..." : "Clear All"}</span>
        </button>
      </div>

      
      <div className="md:hidden  rounded-xl bg-slate-900 p-4 text-white">
        <div className="flex  items-center justify-between">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md hover:bg-slate-700"
          >
            <Menu size={22} />
          </button>

          <button
            onClick={handleDeleteAll}
            disabled={isDeleting || totalTasks.length === 0}
            className="flex items-center gap-2 bg-slate-700 hover:bg-red-600 transition-all duration-300 px-3 py-2 rounded-md disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 size={16} />
            <span>{isDeleting ? "Deleting..." : "Clear All"}</span>
          </button>
        </div>

        {isOpen && (
          <div className="mt-4 flex flex-col gap-2">
            <button
              onClick={() => {
                dispatch(setFilter("all"));
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-md ${
                filter === "all"
                  ? "bg-purple-600/20 border border-purple-700"
                  : "hover:bg-purple-600/20"
              }`}
            >
              <div className="flex items-center gap-2">
                <List size={16} />
                <span>All Task</span>
              </div>
              <span className="bg-purple-600 px-2 py-0.5 rounded-full text-xs">
                {totalTasks.length}
              </span>
            </button>

            <button
              onClick={() => {
                dispatch(setFilter("completed"));
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-md ${
                filter === "completed"
                  ? "bg-emerald-600/20 border border-emerald-700"
                  : "hover:bg-emerald-600/20"
              }`}
            >
              <div className="flex items-center gap-2">
                <CircleCheck size={16} />
                <span>Completed</span>
              </div>
              <span className="bg-emerald-600 px-2 py-0.5 rounded-full text-xs">
                {completedTasks}
              </span>
            </button>

            <button
              onClick={() => {
                dispatch(setFilter("pending"));
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-md ${
                filter === "pending"
                  ? "bg-amber-600/20 border border-amber-700"
                  : "hover:bg-amber-600/20"
              }`}
            >
              <div className="flex items-center gap-2">
                <ClockArrowUp size={16} />
                <span>Pending</span>
              </div>
              <span className="bg-amber-600 px-2 py-0.5 rounded-full text-xs">
                {pendingTasks}
              </span>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default FilterBar;