import express from "express";
import asyncHandler from "express-async-handler";
import { body } from "express-validator";
import { initiatePayment, verifyInvoice } from "../controllers/invoiceController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../utils/validator.js";

const router = express.Router();

router.post(
  "/initialize",
  protect,
  body("invoiceId").isMongoId().withMessage("Valid invoice ID required"),
  validate,
  (req, res, next) => {
    req.params.id = req.body.invoiceId;
    next();
  },
  asyncHandler(initiatePayment),
);
router.get("/verify/:reference", protect, asyncHandler(verifyInvoice));

export default router;
