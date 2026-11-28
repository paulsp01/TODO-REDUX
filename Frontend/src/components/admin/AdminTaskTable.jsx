
import React from "react";
import { CheckCircle2, Clock3, ListTodo } from "lucide-react";

const AdminTaskTable = ({ tasks = [] }) => {
  if (!tasks.length) {
    return (
      <div className="rounded-lg border border-dashed border-slate-700 px-4 py-8 text-center">
        <ListTodo
          className="mx-auto mb-2 text-purple-400"
          size={30}
        />

        <p className="text-sm font-medium text-white">
          No tasks found
        </p>

        <p className="mt-1 text-xs text-slate-400">
          This user has not created any tasks yet.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-700">

      <div className="max-h-60 overflow-y-auto overflow-x-auto">

        <table className="w-full min-w-[520px] text-left text-sm">

          <thead className="sticky top-0 z-10 bg-slate-800 text-slate-300">
            <tr>
              <th className="px-4 py-3 font-semibold">Task</th>
              <th className="px-4 py-3 font-semibold">Description</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-800">
            {tasks.map((task, index) => (
              <tr
                key={task._id || task.id || index}
                className="text-slate-300 transition hover:bg-slate-800/50"
              >
                <td className="px-4 py-3 font-medium text-white">
                  {task.title || "Untitled task"}
                </td>

                <td className="max-w-xs px-4 py-3">
                  <p className="truncate">
                    {task.description || "—"}
                  </p>
                </td>

                <td className="px-4 py-3">
                  {task.completed ? (
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                      <CheckCircle2 size={14} />
                      Completed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-amber-500/10 px-3 py-1 text-xs text-amber-400">
                      <Clock3 size={14} />
                      Pending
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default AdminTaskTable;
