import mongoose from "mongoose";

const userSchema= new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        passwordHash: {
            type: String,
            default: null,
            select: false
        },

        role: {
            type: String,
            enum: ["admin", "operator", "driver"],
            required: true
        },

        status: {
            type: String,
            enum:["invited", "active", "suspended"],
            default: "invited"
        }
    },
    {
        timestamps: true
    }
);

const User =mongoose.model("User", userSchema);

export default User;