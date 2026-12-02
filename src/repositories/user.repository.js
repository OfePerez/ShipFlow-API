import User from "../models/user.model.js";


class UserRepository {
    async findById(userId) {
        return await User.findById(userId);
    }

    async activateUser(userId, passwordHash, session) {
        return await User.findByIdAndUpdate(
            userId,
            {
                $set: {
                    passwordHash,
                    status: "active"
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

export default new UserRepository();