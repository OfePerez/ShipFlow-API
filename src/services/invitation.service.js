import UserRepository from "../repositories/user.repository.js";

class InvitationService {
    async resendInvitation(userId) {
        const user = await UserRepository.findById(userId);

        if (!user) {
            throw new Error("Usuario no encontrado");
        }

        if (user.status !== "invited") {
            throw new Error ("El usuario no está pendiente de activación");
        }
    }
}

export default new InvitationService();