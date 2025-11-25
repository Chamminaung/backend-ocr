import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { createWorker } from "tesseract.js-node";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() }); // Keep in memory

router.post("/", upload.array("images", 10), async (req, res) => {
  if (!req.files || req.files.length === 0)
    return res.status(400).json({ error: "No files uploaded" });

  const results = [];

  for (const file of req.files) {
    const tempPath = path.join("/tmp", `${Date.now()}-${file.originalname}`);
    fs.writeFileSync(tempPath, file.buffer);

    try {
      const worker = createWorker();
      await worker.load();
      await worker.loadLanguage("eng+mya"); // English + Burmese
      await worker.initialize("eng+mya");

      const { text } = await worker.recognize(tempPath);
      results.push({ fileName: file.originalname, text });

      await worker.terminate();
    } catch (err) {
      results.push({ fileName: file.originalname, text: "", error: err.message });
    }

    fs.unlinkSync(tempPath); // Clean up
  }

  res.json({ success: true, results });
});

export default router;
