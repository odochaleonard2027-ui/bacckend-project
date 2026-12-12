const jwt = require ('jsonwebtoken');

//authguide

const auth = (req, res, next) => {
    try{
        const authHeader = req.headers.authorization
        if(!authHeader || !authHeader.startsWith('Bearer')){
            return res.status(401).json({
                message: 'Unauthorized, token missing, please login'
            });
        }
        const token = authHeader.split('')[1]
        const decoded = jwt.verify(token,process.env.JWT_SECRET, JWT_EXPIRES_IN)
        req.user = decoded.id
        next()
    } catch (error) {
        return res.status(401).json({
            message: 'Unauthorized, invalid or expired token'
        });
    }
};
module.exports ={protect: auth};