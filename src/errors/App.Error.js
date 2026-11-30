import { ERROR_CODES } from "../constants/errorCodes.js";

class AppError extends Error {
    constructor(code) {
        const error = ERROR_CODES[code];

        if (!error) {
        throw new Error(`Código de error desconocido: ${code}`);
        }

        super(error.message);

        this.code = code;
        this.statusCode = error.statusCode;
        this.isOperational = true;
    }
}

export default AppError;