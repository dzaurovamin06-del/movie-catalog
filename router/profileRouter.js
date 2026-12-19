import { Router } from "express"
import {
    getProfileController,
    updateProfileController
} from "../controller/profileController.js"
import { authMiddleware } from "../middleware/authMiddleware.js"

const router = Router()

router.get("/", authMiddleware, getProfileController)
router.patch("/", authMiddleware, updateProfileController)

export default router