const jwt = require("jsonwebtoken");
const { JWT_ADMIN_SECRET } = require("../config");

function adminMiddleware(req, res, next) {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(403).json({
            message: "Token not provided",
        });
    }

    try {
        const decoded = jwt.verify(token, JWT_ADMIN_SECRET);

        if (decoded) {
            req.creatorId = decoded.id;
            next();
        } else {
            res.status(403).json({
                message: "You are not Signed In",
            });
        }

    } catch (err) {
        res.status(403).json({
            message: "Invalid token",
        });
    }
}

module.exports = {
    adminMiddleware,
};
