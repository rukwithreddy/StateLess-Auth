const express = require("express");
const staticrouter = express.Router();

const {handleHome,handleSignup,handleLogin} = require("../controllers/static.js");

staticrouter.get("/",handleHome);

staticrouter.get("/signup",handleSignup);
staticrouter.get("/login",handleLogin);


module.exports = staticrouter;