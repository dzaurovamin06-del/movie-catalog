import {getProfile,updateProfile } from '../service/profileService.js'

export async function getProfileController(req,res) {
    try{
        const userId = req.user.userId
         
        const user = await getProfile(userId)

        if(!user){
            return res.status(404).json({
                message: "Пользователь не найден"
            })
        }

        res.status(200).json(user)
    }catch(err){
        res.status(500).json({
            message: "Ошибка при получение профиля"
        })
    }
}

export async function updateProfileController(req,res) {
    try{
        const userId = req.user.userId

        const {name, email} = req.body

        const user = await updateProfile(userId, {
            name,email
        })
        
        if(!user){
            return res.status(404).json({
                message: 'Пользователь не найден'
            })
        }
        res.status(200).json(user)
    }catch(err){
        res.status(400).json({
            message: error.message
        })
    }
}