export const ERROR_CODES = {
    USER_NOT_FOUND: {
        statusCode: 404,
        message: "Usuario no encontrado"
    },

    USER_ALREADY_ACTIVE: {
        statusCode: 409,
        message: "El usuario ya está activado"
    },

    INVALID_INVITATION_STATUS: {
        statusCode: 409,
        message: "El usuario no está pendiente de activación"
    },

    TOKEN_INVALID: {
        statusCode: 400,
        message: "La invitación no es válida"
    },

    TOKEN_EXPIRED: {
        statusCode: 410,
        message: "La invitación ha vencido"
    },

    TOKEN_ALREADY_USED: {
        statusCode: 409,
        message: "La invitación ya fue utilizada"
    },

    TOKEN_REVOKED: {
        statusCode: 410,
        message: "La invitación fue revocada"
    },

    INTERNAL_ERROR: {
        statusCode: 500,
        message: "Error interno del servidor"
    },

    ROUTE_NOT_FOUND: {
    statusCode: 404,
    message: "Ruta no encontrada"
    },

    INVALID_PASSWORD: {
        statusCode: 400,
        message: "La contraseña no cumple con los requisitos de seguridad"
    },
};

