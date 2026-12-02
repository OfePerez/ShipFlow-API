import mongoose from "mongoose";

const tokenSchema= new mongoose.Schema(
    {
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    tokenHash:{
        type: String,
        required: true,
        unique: true
    },
    expiresAt: {
        type: Date,
        required: true
    },
    usedAt: {
        type: Date,
        default: null
    },

    revokedAt: {
        type: Date,
        default: null
    }
},
{
    timestamps: true
}
);

const InvitationToken = mongoose.model("InvitationToken", tokenSchema);

export default InvitationToken;