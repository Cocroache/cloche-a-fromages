import { Router } from "express";
import { home, shop, catalog } from "../controllers/main.controlleer.js"
    import { format } from "sequelize/lib/utils";

const router = Router()

router.get('/', home)
router.get('/boutique', shop)
router.get('/fromages', catalog)

export default router;

