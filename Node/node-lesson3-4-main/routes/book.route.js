import { Router } from "express";
import { borrowBook, returnBook, getAllBooks, getBookById, addBook, updateBook } from "../controllers/book.controller.js";

const router = Router();
router.get('/', getAllBooks);
router.get('/:id', getBookById);
router.post('/', addBook);
router.put('/:id', updateBook);
router.patch('/:id/borrow', borrowBook);
router.patch('/:id/return', returnBook);
export default router;
