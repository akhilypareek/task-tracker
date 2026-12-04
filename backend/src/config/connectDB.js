import sequelize from "./db.js";

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log(" PostgreSQL Connected Successfully");
  } catch (error) {
    console.error(" Database Connection Failed");
    console.error("Error:", error.message);

    process.exit(1);
  }
};

export default connectDB;
