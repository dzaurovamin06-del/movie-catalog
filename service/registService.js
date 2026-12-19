import User from "../model/userModel.js"
import  {hashPassword} from '../utils/hashPassword.js'


export async function register(name, email, password) {
    const candidate = await User.findOne({email})

    if(candidate){
        throw new Error('Пользователь уже существует')
    }

    const hashedPassword = await hashPassword(password)

    const user = await User.create({
        name,
        email,
        password: hashedPassword
    })

    return {
        id: user._id,
        name:user.name,
        email:user.email
    }
}