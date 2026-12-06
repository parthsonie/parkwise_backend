const { SECRET } = require("../Constants/utils")
const jwt = require("jsonwebtoken")

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization ;
    const token = authHeader && authHeader.split(" ")[1] ;

    if (!token) {
        return res.status(401).json({
            message: "Access denied. No token provided."
        });
    }

    jwt.verify(token, SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({
                message: "Invalid or expired token."
            });
        }
        req.user = decoded;
        console.log(req.user , "<==== user from token")
        console.log("verification done")
        next();
    });
};

module.exports = { verifyToken };