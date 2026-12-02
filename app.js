import express from "express";
import path from "path";
import fileUpload from "express-fileupload";
import { fileURLToPath } from "url";

import userRoutes from "./src/routes/userRoutes.js";
import blogRoutes from "./src/routes/blogRoutes.js";
import connectDB from "./src/config/db.js";

connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 4000;
const app = express();
app.use(express.json());
app.use(fileUpload({}));
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));
app.use("/api", userRoutes);
app.use("/api", blogRoutes);

app.listen(PORT, () => {
    console.log("Сервер успешно запущен на порту: " + PORT);
});
