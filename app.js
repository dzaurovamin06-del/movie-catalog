import express from "express"
import "dotenv/config"
import fileUpload from "express-fileupload"
import { connectdDB } from "./config/db.js"
import authRouter from "./router/authRouter.js"
import profileRouter from "./router/profileRouter.js"
import movieRouter from "./router/movieRouter.js"

const app = express()

app.use(express.json())

app.use(fileUpload({
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    abortOnLimit: true
}))

app.use("/uploads", express.static("uploads"))

app.use("/api/auth", authRouter)
app.use("/api/profile", profileRouter)
app.use("/api/movies", movieRouter)

async function startServer() {
    try {
        await connectdDB()

        app.listen(3000, () => {
            console.log("Сервер успешно запущен")
        })

    } catch (error) {
        console.log(error.message)
    }
}

startServer()