export function notFound(req, res, next) {
    const error = new Error(
        `Route not found: ${req.originalUrl}`
    );

    error.statusCode = 404;

    next(error);
}

export function errorHandler(err, req, res, next) {
    console.error(err);

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message:
            statusCode === 500
                ? "Internal server error"
                : err.message
    });
}