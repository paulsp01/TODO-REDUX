
import { useState } from "react";
import { Plus, StickyNote, List } from "lucide-react";
import { useDispatch } from "react-redux";

import { addTask } from "../redux/todoSlice";
import { addTodo } from "../api/todoApi";

const Taskform = () => {
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !desc.trim()) {
      setError("All fields are required");
      return;
    }

    try {
      const res = await addTodo(title, desc);

    
      dispatch(addTask(res.data.todo));

      setTitle("");
      setDesc("");
    } catch (error) {
      setError(
        error.response?.data?.message || "Todo create failed"
      );
    }
  };

  return (
    <div className="lg:w-full px-4 py-2">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col lg:flex-row gap-5 lg:items-end"
      >
        <div className="relative flex flex-col w-full lg:w-1/3">
          <label className="mb-2 text-white">Title</label>

          <List
            size={18}
            className="absolute left-3 top-12 text-slate-400"
          />

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="Write title..."
            className="w-full pl-10 p-3 border border-slate-600 bg-slate-800 text-white rounded-md capitalize focus:outline-none"
          />
        </div>

        <div className="relative flex flex-col w-full lg:flex-1">
          <label className="mb-2 text-white">Description</label>

          <StickyNote
            size={18}
            className="absolute left-3 top-12 text-slate-400"
          />

          <input
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            type="text"
            placeholder="Write description..."
            className="w-full pl-10 p-3 border border-slate-600 bg-slate-800 text-white rounded-md capitalize focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto h-12 px-5 bg-purple-600 hover:bg-purple-800 rounded-md flex items-center justify-center gap-2 text-white"
        >
          <Plus size={18} />
          Add Task
        </button>
      </form>

      {error && (
        <p className="text-red-400 mt-2">{error}</p>
      )}
    </div>
  );
};

export default Taskform;
