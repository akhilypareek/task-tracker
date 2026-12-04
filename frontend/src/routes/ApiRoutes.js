class ApiRoutes {
  static BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

  static TASKS = `${ApiRoutes.BASE_URL}/tasks`;
  
  static GET_TASKS = (status) =>
    status && status !== "All"
      ? `${ApiRoutes.BASE_URL}/tasks?status=${encodeURIComponent(status)}`
      : `${ApiRoutes.BASE_URL}/tasks`;
      
  static CREATE_TASK = `${ApiRoutes.BASE_URL}/tasks`;
  
  static UPDATE_TASK_STATUS = (id) => `${ApiRoutes.BASE_URL}/tasks/${id}`;
  
  static DELETE_TASK = (id) => `${ApiRoutes.BASE_URL}/tasks/${id}`;
}

export default ApiRoutes;
