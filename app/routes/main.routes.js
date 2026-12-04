import { Router } from "express";
import { home, shop } from "../controllers/main.controlleer.js"
    import { format } from "sequelize/lib/utils";

const router = Router()

router.get('/', home)
router.get('/boutique', shop)

export default router;

