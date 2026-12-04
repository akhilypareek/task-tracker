import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import DeleteModal from "./components/DeleteModal";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ApiRoutes from "./routes/ApiRoutes";
import { DeleteAction, GetAction, PatchAction } from "./utils/actions";
import { getErrorMessage } from "./utils/getErrorMessage";

import { CheckCircle, Clock, ListTodo, Plus, RefreshCw } from "lucide-react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [statsData, setStatsData] = useState({
    total: 0,
    todo: 0,
    inprogress: 0,
    done: 0,
  });

  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [fetchError, setFetchError] = useState("");
  const [selectedTask, setSelectedTask] = useState(null);
  const [taskModal, setTaskModal] = useState(false);
  const [filter, setFilter] = useState("All");
  const [appliedFilter, setAppliedFilter] = useState("All");

  // function for fetch task data (and stats)
  const fetchTasks = async (status = "All") => {
    try {
      setLoading(true);
      setError("");
      setFetchError("");

      const response = await GetAction(ApiRoutes.GET_TASKS(status));

      if (response?.success) {
        setTasks(response.data || []);
        setStatsData(
          response.stats || {
            total: 0,
            todo: 0,
            inprogress: 0,
            done: 0,
          },
        );
      }
    } catch (err) {
      setFetchError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // function for apply filter
  const handleFilterChange = (status) => {
    setAppliedFilter(status);
    fetchTasks(status);
  };

  useEffect(() => {
    fetchTasks("All");
  }, []);

  // function for creating task
  const handleTaskCreated = (newTask) => {
    setTaskModal(false);
    fetchTasks(appliedFilter);
  };

  // function for status change
  const handleStatusChange = async (id, status) => {
    try {
     const res =  await PatchAction(ApiRoutes.UPDATE_TASK_STATUS(id), { status });
      toast.success(res?.message || "Task status updated!");
      fetchTasks(appliedFilter); // for refreshing  table and stats
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  // function for delete function
  const handleDelete = async () => {
    if (!selectedTask) return;
    try {
      setDeleting(true);
      const res = await DeleteAction(ApiRoutes.DELETE_TASK(selectedTask.id));
      toast.success(res?.message || "Task deleted!");
      setSelectedTask(null);
      fetchTasks(appliedFilter); // for refreshing  table and stats
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  // stats array
  const stats = [
    {
      title: "Total Tasks",
      count: statsData.total,
      icon: ListTodo,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      title: "To Do",
      count: statsData.todo,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      title: "In Progress",
      count: statsData.inprogress,
      icon: RefreshCw,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Done",
      count: statsData.done,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-blue-200 bg-white">
        <div className="mx-auto flex items-center justify-between px-5 py-5">
          <div>
            <h1 className="text-2xl font-bold text-blue-600">Task Tracker</h1>
          </div>

          <button
            onClick={() => setTaskModal(true)}
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            <Plus size={18} />
            Add Task
          </button>
        </div>
      </header>

      <main className="px-5 py-8">
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-4 rounded-xl border border-blue-200 bg-white p-5"
              >
                <div className={`rounded-lg p-3 ${item.bg}`}>
                  <Icon className={item.color} size={25} />
                </div>
                <div>
                  <p className="text-sm text-blue-500">{item.title}</p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-800">
                    {item.count}
                  </h2>
                </div>
              </div>
            );
          })}
        </section>

        {error && (
          <div className="mb-6 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <p>{error}</p>
            <button onClick={() => setError("")} className="font-bold">
              ✕
            </button>
          </div>
        )}

        <section className="mt-8">
          {loading ? (
            <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">
              <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
              <p className="text-sm text-slate-500">Loading tasks...</p>
            </div>
          ) : fetchError ? (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-5 py-10 text-center text-sm text-red-700"
            >
              <p>{fetchError}</p>
              <button
                onClick={() => fetchTasks(appliedFilter)}
                className="mt-4 rounded-lg bg-red-700 px-4 py-2 font-medium text-white hover:bg-red-800"
              >
                Try again
              </button>
            </div>
          ) : (
            <TaskList
              filter={filter}
              setFilter={setFilter}
              appliedFilter={appliedFilter}
              setAppliedFilter={setAppliedFilter}
              tasks={tasks}
              onStatusChange={handleStatusChange}
              onDelete={setSelectedTask}
              onFilterChange={handleFilterChange}
            />
          )}
        </section>
      </main>

      <DeleteModal
        task={selectedTask}
        onConfirm={handleDelete}
        onCancel={() => setSelectedTask(null)}
        loading={deleting}
      />

      {taskModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => setTaskModal(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <button
                onClick={() => setTaskModal(false)}
                className="absolute right-4 top-4 z-10 rounded-lg p-1.5 text-red-400 hover:bg-slate-100 cursor-pointer transition"
                aria-label="Close modal"
              >
                ✕
              </button>

              <TaskForm onTaskCreated={handleTaskCreated} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
