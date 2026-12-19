import User from "../model/userModel.js";
import { comparePassword } from "../utils/comparePassword.js";
import { generateToken } from "../utils/generateToken.js";


export async function login(email, password) {
    const user = await User.findOne({email})

    if(!user){
        throw new Error('Неверная почта или пароль')
    }

    const isMatch = await comparePassword(password, user.password)

    if(!isMatch){
        throw new Error("Неверная почта или пароль")
    }

    const token = generateToken(user._id.toString())

    return {
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    }
}   