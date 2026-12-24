import express from "express";

import {
  createProduct,
  deleteProduct,
  getProduct,
  getProductById,
  getLatestProducts,
  searchProducts,
  updateProduct
} from "../controller/productController.js";

import {
  uploadProductImages
} from "../controller/mediaController.js";

import { isAdmin } from "../controller/userController.js";

import upload from "../middware/upload.js";

const productRouter = express.Router();

// Admin authentication middleware
function requireAdmin(req, res, next) {
  if (!isAdmin(req)) {
    return res.status(403).json({
      message: "Admin access required"
    });
  }

  next();
}

// Image upload
productRouter.post(
  "/upload-images",
  requireAdmin,
  upload.array("images", 10),
  uploadProductImages
);

// Product routes
productRouter.post("/", createProduct);
productRouter.get("/", getProduct);
productRouter.get("/latest", getLatestProducts);
productRouter.get("/search/:query", searchProducts);
productRouter.get("/:productId", getProductById);
productRouter.delete("/:productId", deleteProduct);
productRouter.put("/:productId", updateProduct);

export default productRouter;