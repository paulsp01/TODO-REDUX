
import React from "react";
import { X } from "lucide-react";
import { useDispatch } from "react-redux";

import { editTask } from "../redux/todoSlice";
import { updateTodo } from "../api/todoApi";

const Edit = ({
  isOpen,
  setIsOpen,
  editTitle,
  setEditTitle,
  editDesc,
  setEditDesc,
  editId,
}) => {
  const dispatch = useDispatch();

  if (!isOpen) return null;

  const handleEdit = async () => {
    if (!editTitle.trim() || !editDesc.trim()) {
      return;
    }

    try {
      const res = await updateTodo(editId, {
        title: editTitle,
        description: editDesc,
      });

      dispatch(editTask(res.data.updatedTodo));

      setIsOpen(false);
    } catch (error) {
      console.log(
        error.response?.data?.message || error.message
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4">
      <div className="relative w-full max-w-lg bg-slate-900 rounded-xl p-5 md:p-6 border border-slate-700">

        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
        >
          <X size={22} />
        </button>

        <h2 className="text-white text-xl md:text-2xl font-semibold mb-5">
          Edit Task
        </h2>

        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          placeholder="Task Title"
          className="w-full p-3 mb-4 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
        />

        <textarea
          value={editDesc}
          onChange={(e) => setEditDesc(e.target.value)}
          placeholder="Task Description"
          className="w-full h-32 p-3 bg-slate-800 border border-slate-700 rounded-lg text-white resize-none focus:outline-none focus:border-purple-500"
        />

        <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:justify-end">
          <button
            onClick={() => setIsOpen(false)}
            className="w-full sm:w-auto px-5 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition"
          >
            Cancel
          </button>

          <button
            onClick={handleEdit}
            className="w-full sm:w-auto px-5 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white transition"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Edit;
