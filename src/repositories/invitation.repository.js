import invitationToken from "../models/invitationToken.model.js";

class InvitationRepository {

    async create(data, session) {
        const [invitation] = await invitationToken.create(
            [data],
            {session}
        );

        return invitation;
    }

    async revokePrevious(userId, session) {
        return await invitationToken.updateMany (
            {
                userId,
                usedAt: null,
                revokedAt: null
            },
            {
                $set: {
                    revokedAt: new Date()
                }
            },
            {session}
        );
    }

    async findbyTokenHash(tokenHash) {
        return await invitationToken.findOne({ tokenHash});
    }

    async markAsUsed(invitationId, session) {
        return await invitationToken.findOneAndUpdate(
            {
                _id: invitationId,
                usedAt: null,
                revokedAt: null,
                expiresAt: {$gt: new Date()}
            },
            {
                $set: {
                    usedAt: new Date()
                }
            },
            {
                new: true,
                runValidators: true,
                session
            }
        );
    }
}

export default new InvitationRepository();