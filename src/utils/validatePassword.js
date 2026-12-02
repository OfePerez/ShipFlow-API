import AppError from "../errors/App.Error.js";

export const validatePassword = (password) => {
    if (typeof password !== "string") {
        throw new AppError("INVALID_PASSWORD");
    }

    const length = [...password].length;
    const bytes = Buffer.byteLength(password, "utf8");

    if (length < 12 || bytes > 72) {
        throw new AppError("INVALID_PASSWORD");
    }
};
