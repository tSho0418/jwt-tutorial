const JWT = require("jsonwebtoken");

module.exports = async (req, res, next) => {

    const token = req.header("x-auth-token");

    if(!token){
        res.status(400).json([
            {
                message: "no authorization",
            }
        ])
    }else{

        try{
            let user = await JWT.verify(token, "SECRET");
            req.user = user.email;
            next();
        }
        catch{
            return res.status(400).json([
            {
                message: "not match token",
            }
        ])
        }
    }
}