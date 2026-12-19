import { verifyToken } from "../utils/verifyToken.js";

export function authMiddleware(req,res,next){
    try{
        const authHeader = req.headers.authorization

        if(!authHeader || !authHeader.startsWith('Bearer ')){
            return req.status(401).json({
                message: "Токен не предоставлен"
            })
        }

        const token = authHeader.split(' ')[1]

        const decoded = verifyToken(token)

        req.user = decoded
    }catch(err){
        return res.status(401).json({
            message: "Недействительный токен"
        })
    }

    next()
}