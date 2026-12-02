import { randomBytes, createHash} from "node:crypto";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { validatePassword } from "../utils/validatePassword.js";
import UserRepository from "../repositories/user.repository.js";
import AppError from "../errors/App.Error.js";
import invintationRepository from "../repositories/invitation.repository.js";

class InvitationService {
    async resendInvitation(userId) {
        const user = await UserRepository.findById(userId);

        if (!user) {
            throw new AppError("USER_NOT_FOUND");
        }

        if (user.status !== "invited") {
            throw new AppError("INVALID_INVITATION_STATUS");
        }

        //token
        const token = randomBytes(32).toString("hex");

        //hash del token
        const tokenHash = createHash("sha256")
        .update(token)
        .digest("hex");

        const now = new Date();

        const expiresAt = new Date(
            now.getTime() + 24 * 60 * 60 * 1000
        );

        await mongoose.connection.transaction(async (session) => {
            await invintationRepository.revokePrevious(userId, session);

            await invintationRepository.create(
                {
                    userId,
                    tokenHash,
                    expiresAt
                },
                session
            );
        });
    }

    async accepInvitation(token, password) {
        const tokenHash = createHash ("sha256")
            .update(token)
            .digest("hex");
        const invitation = await invintationRepository.findByTokenHash(tokenHash);

        if (!invitation) {
            throw new AppError("TOKEN_INVALID");
        }

        if(invitation.usedAt !== null) {
            throw new AppError("TOKEN_ALREADY_USED");
        }

        if (invitation.revokedAt !== null) {
            throw new AppError("TOKEN_REVOKED");
        }

        if(invitation.expiresAt <= new Date()){
            throw new AppError("TOKEN_EXPIRED");
        }

        const user = await UserRepository.findById(invitation.userId);

        if(!user) {
            throw new AppError("USER_NOT_FOUND");
        }

        if(user.status !== "invited") {
            throw new AppError("INVALID_INVITATION_STATUS");
        }

        validatePassword(password);

        const passwordHash = await bcrypt.hash(password, 12);
    }
}

export default new InvitationService();