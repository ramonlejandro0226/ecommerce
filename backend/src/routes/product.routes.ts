import  { Router } from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { createProductHandler } from "../controllers/product.controllers.js";
import { requireRole } from "../middleware/role.middleware.js";

const productRouter = Router();

productRouter.post("/", authenticate, requireRole("ADMIN"), createProductHandler);
productRouter.get("/", (_req, res) => {
  res.json([]);
});

export default productRouter;
