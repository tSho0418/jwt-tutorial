const router  = require("express").Router();
const { body, validationResult } = require('express-validator');

const JWT = require("jsonwebtoken");
const { PublicPosts, PrivatePosts } = require("./db/Post");
const checkAuth = require("../middleware/checkAuth");

router.get("/public", (req, res) => {
    res.json(PublicPosts);
})

router.get("/private", checkAuth, (req,res) => {
    res.json(PrivatePosts);
})

module.exports = router;