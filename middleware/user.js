const JWT_USER_SECRET = require("../config")
const jwt = require("jsonwebtoken")
function userMiddleware(req,res,next){
    const token = req.headers.Authorization;
    const decoded = jwt.verify(token, JWT_USER_SECRET);

    if(decoded){
        req.userId = decoded.id;
        next();
    }
    else{
        res.status(403).json({
            message: "You are not Signed In",
        })
    }

}

module.exports = {
    userMiddleware,
}