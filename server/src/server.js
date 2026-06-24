const app = require("./app");
const { connectDb } = require("./config/db");

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await connectDb();

    const server = app.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

    // ---------------- CRASH HANDLERS ----------------
    process.on("uncaughtException", (err) => {
      console.error("Uncaught Exception:", err);
    });

    process.on("unhandledRejection", (err) => {
      console.error("Unhandled Rejection:", err);
    });

    // ---------------- GRACEFUL SHUTDOWN ----------------
    process.on("SIGTERM", () => {
      server.close(() => {
        console.log("Process terminated");
      });
    });
  } catch (err) {
    console.error("Server failed:", err);
    process.exit(1);
  }
}

start();