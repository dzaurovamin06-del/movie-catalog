import mongoose from "mongoose";

export async function connectdDB() {
    await mongoose.connect(process.env.MONGO_URL)
    console.log("База данных успешно подключена");
}