import { useFormik } from "formik";
import * as Yup from "yup";
import { Plus } from "lucide-react";
import { PostAction } from "../utils/actions";
import ApiRoutes from "../routes/ApiRoutes";
import { toast } from "react-toastify";
import { getErrorMessage } from "../utils/getErrorMessage";

// schema for form inputs
const taskSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required("Task title is required")
    .max(100, "Title cannot exceed 100 characters"),
  description: Yup.string(),
  status: Yup.string().oneOf(
    ["TO DO", "IN PROGRESS", "DONE"],
    "Invalid status",
  ),
  priority: Yup.string().oneOf(["LOW", "MEDIUM", "HIGH"], "Invalid priority"),
});

function TaskForm({ onTaskCreated }) {
  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      status: "TO DO",
      priority: "MEDIUM",
    },
    validationSchema: taskSchema,
    onSubmit: async (values, { setSubmitting, resetForm, setFieldError }) => {
      try {
        const payload = {
          ...values,
          title: values.title.trim(),
          description: values.description.trim(),
        };

        const res = await PostAction(ApiRoutes.CREATE_TASK, payload);
        toast.success(res?.message || "Task created successfully!");
        onTaskCreated(res.data);

        resetForm();
      } catch (err) {
        const message = getErrorMessage(err);
        toast.error(message);
        setFieldError("title", message);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const inputClass =
    "w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  const errorClass =
    "w-full rounded-lg border border-red-300 px-4 py-3 text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold text-slate-800">Create New Task</h2>

      <form onSubmit={formik.handleSubmit} noValidate>
        {/* title input */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Task Title *
          </label>
          <input
            type="text"
            name="title"
            placeholder="Enter task title"
            value={formik.values.title}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            maxLength={100}
            className={
              formik.touched.title && formik.errors.title
                ? errorClass
                : inputClass
            }
          />
          <div className="mt-1 flex items-center justify-between">
            {formik.touched.title && formik.errors.title ? (
              <p className="text-xs text-red-600">{formik.errors.title}</p>
            ) : (
              <span />
            )}
            <p className="text-xs text-slate-400">
              {formik.values.title.length}/100 characters
            </p>
          </div>
        </div>

        {/* description input */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Description
          </label>
          <textarea
            name="description"
            rows="3"
            placeholder="Enter task description"
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={inputClass}
          />
        </div>

        <div className="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* status dropdown */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Status
            </label>
            <select
              name="status"
              value={formik.values.status}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={
                formik.touched.status && formik.errors.status
                  ? errorClass
                  : inputClass
              }
            >
              <option value="TO DO">To Do</option>
              <option value="IN PROGRESS">In Progress</option>
              <option value="DONE">Done</option>
            </select>
            {formik.touched.status && formik.errors.status && (
              <p className="mt-1 text-xs text-red-600">
                {formik.errors.status}
              </p>
            )}
          </div>

          {/* priority dropdown */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Priority
            </label>
            <select
              name="priority"
              value={formik.values.priority}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={
                formik.touched.priority && formik.errors.priority
                  ? errorClass
                  : inputClass
              }
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
            {formik.touched.priority && formik.errors.priority && (
              <p className="mt-1 text-xs text-red-600">
                {formik.errors.priority}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={formik.isSubmitting}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Plus size={18} />
          {formik.isSubmitting ? "Creating..." : "Create Task"}
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
