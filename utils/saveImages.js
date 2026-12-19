import fs from 'node:fs/promises'
import path from "node:path"
import {v4 as uuidv4} from "uuid"

export async function saveImages(files) {
    if(!files){
        return []
    }

    if(!Array.isArray(files)){
        files = [files]
    }

    if(files.length > 5){
        throw new Error ("Максимум 5 фотографий")
    }

    const allowedTypes = {
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".webp": "image/webp"
    }

    const folder = path.resolve("uploads", "movies")

    await fs.mkdir(folder, {recursive: true})

    const images = []

    for (const file of files) {
        const extension = path.extname(file.name).toLowerCase()

        if (allowedTypes[extension] !== file.mimetype) {
            throw new Error("Недопустимый формат изображения")
        }
    }

    for (const file of files) {
        const extension = path.extname(file.name).toLowerCase()

        const fileName = uuidv4() + extension

        const filePath = path.join(folder, fileName)

        await file.mv(filePath)

        images.push(`/uploads/movies/${fileName}`)
    }

    return images
}