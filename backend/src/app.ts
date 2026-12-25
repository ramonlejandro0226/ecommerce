import express, { type Request, type Response } from "express";
import { PORT } from "./config/env.js";

const app = express();

app.get("/", (req: Request, res: Response) => {
  res.send({ message: "Primera ruta" });
});

app.listen(PORT, () => {
  console.log(`Server running in Port:${PORT}`);
});
