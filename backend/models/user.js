import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "provider", "admin"], default: "user" },
    isApproved: { type: Boolean, default: false },
    earnings: { type: Number, default: 0 },
    serviceCategory: { type: String }
}, { timestamps: true });

export default mongoose.model("User", UserSchema);
