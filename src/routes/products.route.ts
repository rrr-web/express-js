import { Router } from "express";
import {
  deleteById,
  getProduct,
  getProductById,
  patchProductById,
  postProduct,
  putProductById,
} from "../controllers/products.controller.ts";

const productRoute: Router = Router();

productRoute.get("/", getProduct);
productRoute.post("/", postProduct);
productRoute.get("/:id", getProductById);
productRoute.put("/:id", putProductById);
productRoute.patch("/:id", patchProductById);
productRoute.delete("/:id", deleteById);

export default productRoute;
