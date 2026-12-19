import User from '../model/userModel.js'

export async function getProfile(userId) {
    const user = await User.findById(userId).select('-password')

    return user
}

export async function updateProfile(userId, data) {
    const user = await User.findByIdAndUpdate(
        userId,
        data,
        {
            new:true,
            runValidators: true
        }
    ).select('-password')

    return user
}