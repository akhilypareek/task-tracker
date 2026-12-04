
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message =
    err.statusCode ? err.message : "Something went wrong. Please try again.";

  if (statusCode >= 500) {
    console.error("❌ Server Error:", err);
  }

  return res.status(statusCode).json({
    success: false,
    message,
    errors: err.errors || [],
  });
};

export default errorHandler;

