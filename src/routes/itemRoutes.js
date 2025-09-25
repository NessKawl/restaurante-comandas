import { Router } from "express";
import {
  createItem,
  getItems,
  getItem,
  updateItem,
  deleteItem,
} from "../controllers/item.controller.js";

const router = Router();

router.post("/", createItem);      // CREATE
router.get("/", getItems);         // READ ALL
router.get("/:id", getItem);       // READ ONE
router.put("/:id", updateItem);    // UPDATE
router.delete("/:id", deleteItem); // DELETE

export default router;
