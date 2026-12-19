import {Router} from 'express'
import { registerController } from '../controller/registerController.js'
import { loginController } from '../controller/loginController.js'

const router = Router()

router.post('/register', registerController)
router.post('/login', loginController )

export default router