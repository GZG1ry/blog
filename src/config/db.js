import mongoose from "mongoose";

export default async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/blog");
        console.log("Успешное подключение к MongoDB!");
    } catch (err) {
        console.log("Ошибка при подключении к MongoDB", err);
        process.exit(1);
    }
}