import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import ocrRoutes from "./routes/ocr.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/ocr", ocrRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`OCR server running on port ${PORT}`));
