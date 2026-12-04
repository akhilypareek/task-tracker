import { Trash2 } from "lucide-react";

function TaskList({
  filter,
  setFilter,
  appliedFilter,
  setAppliedFilter,
  tasks,
  onStatusChange,
  onDelete,
  onFilterChange,
}) {
  // filter function
  const handleApplyFilter = () => {
    setAppliedFilter(filter);

    if (onFilterChange) {
      onFilterChange(filter);
    }
  };

  // Reset filter function
  const handleResetFilter = () => {
    setFilter("All");
    setAppliedFilter("All");

    if (onFilterChange) {
      onFilterChange("All");
    }
  };

  return (
    <div className="rounded-xl border border-blue-200 bg-white p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-blue-500">My Tasks</h2>
        {/* status dropdown  */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500"
          >
            <option value="All">All Tasks</option>
            <option value="TO DO">To Do</option>
            <option value="IN PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>

          <button
            onClick={handleApplyFilter}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Apply
          </button>

          {appliedFilter !== "All" && (
            <button
              onClick={handleResetFilter}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="rounded-xl bg-slate-50 px-5 py-14 text-center">
          <h3 className="font-semibold text-slate-700">No tasks found</h3>
        </div>
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-blue-50 text-sm text-slate-600">
                <th className="px-4 py-4 font-semibold">#</th>
                <th className="px-4 py-4 font-semibold">Title</th>
                <th className="px-4 py-4 font-semibold">Description</th>
                <th className="px-4 py-4 font-semibold">Priority</th>
                <th className="px-4 py-4 font-semibold">Created At</th>
                <th className="px-4 py-4 font-semibold">Status</th>
                <th className="px-4 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((task, index) => (
                <tr
                  key={task.id}
                  className="border-b border-blue-100 transition"
                >
                  <td className="px-4 py-4 font-semibold text-slate-800">
                    {index + 1}.
                  </td>
                  <td className="px-4 py-4 font-semibold text-slate-800">
                    {task.title}
                  </td>

                  <td className="max-w-[250px] truncate px-4 py-4 text-sm text-slate-500">
                    {task.description || "-"}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        task.priority === "LOW"
                          ? "bg-green-50 text-green-700"
                          : task.priority === "MEDIUM"
                            ? "bg-yellow-50 text-yellow-700"
                            : "bg-red-50 text-red-700"
                      }`}
                    >
                      {task.priority}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-500">
                    {task.created_at
                      ? new Date(task.created_at)
                          .toLocaleDateString("en-GB")
                          .replaceAll("/", "-")
                      : "N/A"}
                  </td>

                  <td className="px-4 py-4">
                    <select
                      value={task.status}
                      onChange={(e) => onStatusChange(task.id, e.target.value)}
                      className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500"
                    >
                      <option value="TO DO">To Do</option>
                      <option value="IN PROGRESS">In Progress</option>
                      <option value="DONE">Done</option>
                    </select>
                  </td>

                  <td className="px-4 py-4 text-center">
                    <button
                      onClick={() => onDelete(task)}
                      className="cursor-pointer text-red-600 transition"
                      title="Delete Task"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TaskList;
