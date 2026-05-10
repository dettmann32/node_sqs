import { Router } from "express";
import { sendMessage, receiveMessages, deleteMessage, purgeQueue } from "../services/sqs.js";

const router = Router();

router.post("/send", async (req, res) => {
  try {
    await sendMessage(req.body);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/receive", async (_req, res) => {
  try {
    const messages = await receiveMessages();
    res.json({ messages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/delete", async (req, res) => {
  try {
    await deleteMessage(req.body.receiptHandle);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/purge", async (_req, res) => {
  try {
    await purgeQueue();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
