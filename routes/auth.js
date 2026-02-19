const router  = require("express").Router();
const { body, validationResult } = require('express-validator');
const { User } = require("./db/User");
const bcrypt = require("bcryptjs");
const JWT = require("jsonwebtoken");
const { application } = require("express");

router.get("/", (req, res) => {
    res.send("Hello Auth");
})

router.post("/register", body("email").isEmail(), body("password").isLength({min:6}), async(req, res) => {
    const email = req.body.email;
    const password = req.body.password;

    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({ errors: errors.array() });
    }

    const user = User.find((user) => user.email === email);

    if(user){
        return res.status(400).json([
            {
                message: "this user is already exist",
            }
        ])
    }

    let hashedPassword = await bcrypt.hashSync(password, 10);
    // console.log(hashedPassword);

    User.push({
        email,
        password: hashedPassword,
    });

    const token = await JWT.sign(
    {
        email,
    },
    "SECRET",
    {
        expiresIn: "24h",
    });

    return res.json({
        token: token
    })
})

router.post("/login", async (req, res) => {
    const {email, password} = req.body;

    const user = User.find((user) => user.email === email);

    if(!user){
        return res.status(400).json([
            {
                message: "this user is not exist",
            }
        ])
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        return res.status(400).json(
        [
            {

                message: "wrong password"
            }
        ]
    )}

    const token = await JWT.sign(
    {
        email,
    },
    "SECRET",
    {
        expiresIn: "24h",
    });

    return res.json({
        token: token
    })
})

router.get("/allUsers", (req,res) => {
    res.send(User);
})

module.exports = router;