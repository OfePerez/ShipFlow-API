const errorHandler = (err,req,res,next) => {
    const statusCode = err.statusCode || 500;

    const errorCode = err.isOperational
        ? err.code
        : "INTERNAL_ERROR";

    const message = err.isOperational
        ? err.message
        : "Error interno del servidor";
    return res.status(statusCode).json({
        success: false,
        error: {
            code: errorCode,
            message
        }
    });
};

export default errorHandler;