import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true,
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        lowercase: true,
    },
    password: {
        type: String,
        minlength: 6,
        required: true,
        select: false,
    },
    role: {
        type: String,
        enum: "user",
        default: "user",
    },
});

export default mongoose.model("User", userSchema);
