import { Router } from "express"
import {
    getMoviesController,
    getMovieByIdController,
    createMovieController
} from "../controller/movieController.js"
import  {authMiddleware}  from "../middleware/authMiddleware.js"


const router = Router()

router.get("/", getMoviesController)
router.get("/:id", getMovieByIdController)
router.post("/", authMiddleware, createMovieController)

export default router