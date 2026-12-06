import { Router } from "express";
import { home, shop, catalog, product } from "../controllers/main.controlleer.js"


const router = Router()

router.get('/', home)
router.get('/boutique', shop)
router.get('/fromages', catalog)
router.get('/fromages/:id', product)

export default router;

