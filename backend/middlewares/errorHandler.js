const errorHandler = async (err, req, res, next) => {
    const errorCode = res.statusCode === 200 ? 500 : res.statusCode;

    res.status(errorCode).json({
        status: false,
        message: err.message || 'Internal Server Error'
    });
}

export default errorHandler;