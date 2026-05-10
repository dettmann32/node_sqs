import "dotenv/config";
import express from "express";
import queueRoutes from "./routes/queue.js";
import { ensureQueue } from "./services/sqs.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.use("/api/queue", queueRoutes);

async function start() {
  try {
    await ensureQueue();
    console.log(`Queue ${process.env.QUEUE_NAME} ready`);
  } catch (err) {
    console.error("Failed to create queue:", err.message);
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start();
