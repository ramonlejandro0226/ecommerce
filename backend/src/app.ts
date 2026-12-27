import express, { type Request, type Response } from "express";
import { PORT } from "./config/env.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import productRouter from "./routes/product.routes.js";

const app = express();
app.use(express.json());
app.use(cookieParser()); 

app.use("/api/v1/auth",authRouter)
app.use("/api/v1/products",productRouter)

app.get("/", (req: Request, res: Response) => {
  res.send({ message: "Primera ruta" });
});

app.listen(PORT, () => {
  console.log(`Server running in Port:${PORT}`);
});
