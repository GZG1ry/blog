import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Укажите заголовок поста!"],
        trim: true
    },
    content: {
        type: String,
        required: [true, "Укажите текст поста!"],
        trim: true
    },
    cover: {
        type: String,
        trim: true,
        default: ""
    },
    images: [{
        type: String
    }],
    tags: [{
        type: String,
        trim: true
    }]
});

export default mongoose.model("Blog", blogSchema);
