import { Router } from "express";
import { getAllUsers,signInUser,signUpUser } from "../controllers/users.controller";

const router = Router();
router.get('/', getAllUsers);
router.post('/sign-up', signUpUser);
router.post('/sign-in', signInUser);
export default router;