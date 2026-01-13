import {Router} from "express";
import { loginUser, logOutUser, regsiterUser } from "../controllers/users.controller.js";

const router = Router();

router.route('/register').post(regsiterUser);
router.route('/login').post(loginUser);
router.route('/logout').post(logOutUser);

export default router;