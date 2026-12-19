import { login } from "../service/loginService.js"

export async function loginController(req,res) {
    try{
        const {email, password} = req.body

        if(!email || !password){
            return res.status(400).json({
                message:'Заполните все поля'
            })
        }

        const data = await login(email, password)

        res.status(200).json(data)
    }catch(err){
        res.status(401).json({
            message: err.message
        })
    }
}