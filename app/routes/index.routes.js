import { Router } from "express";
import mainRouter from './main.routes.js'
import { middleware404 } from "../middelewares/404.middelewares.js";

const router = Router()

router.use(mainRouter)
router.use(middleware404);

export default router;