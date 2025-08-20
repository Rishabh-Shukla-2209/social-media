const errorHandler = (err, req, res, next) => {
    const errorCode = res.statusCode === 200 ? 500 : res.statusCode;    
    res.status(errorCode).json({
        message: err.message || 'Internal Server Error'
    });
}

export default errorHandler;