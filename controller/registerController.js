import { register } from "../service/registService.js";

export async function registerController(req, res) {
    try{
        const { name, email, password} = req.body

        if(!name || !email || !password){
            return res.status(400).json({
                message: 'Заполните все поля'
            })
        }

        const user = await register(name, email, password)

        res.status(201).json(user)
    }catch(err){
        res.status(400).json({
            message: err.message
        })
    }
}