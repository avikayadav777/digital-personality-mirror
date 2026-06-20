const app = require("./app");
const { connectDb } = require("./config/db");
const { PORT } = require("./config/env");

async function bootstrap() {
  await connectDb();
  app.listen(PORT, () => {
    console.log(`DPM API running on http://localhost:${PORT}`);
  });
}

bootstrap().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
