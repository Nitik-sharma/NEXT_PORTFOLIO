import mongoose from "mongoose";

type ConnectionObject = {
  isConnected?: number;
};

const connection: ConnectionObject = {};

async function dbConnection(): Promise<void> {
  if (connection.isConnected) {
    console.log("Already connected to database");
    return;
  }

  try {
    const db = await mongoose.connect(process.env.MONGO_URI || "", {
      dbName: "portfolio", // optional but recommended
    });

    connection.isConnected = db.connections[0].readyState;

    console.log("✅ DB connected successfully");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    throw new Error("Database connection failed"); // better than process.exit
  }
}

export default dbConnection;
