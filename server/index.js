
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = process.env.PORT || 3001;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.disable("x-powered-by");

const distPath = path.resolve(__dirname, "../dist");

app.use(express.static(distPath));

app.get("/{*splat}", (req, res, next) => {
  res.sendFile(path.join(distPath, "index.html"), (error) => {
    if (error) next(error);
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("------------------------------------");
  console.log("MEDHA KRUTHI website running on", PORT);
  console.log("------------------------------------");
});
