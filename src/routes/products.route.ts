import { Router } from "express";
import { getProduct, getProductById, postProduct } from "../controllers/products.controller.ts";

const productRoute: Router = Router()

productRoute.get('/', getProduct)
productRoute.post('/', postProduct)
productRoute.get('/:id', getProductById)

export default productRoute