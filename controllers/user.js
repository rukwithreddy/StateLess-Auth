const User = require("../models/users.js");
const {v4: uuidv4} = require("uuid");
const {setUser} = require("../service/auth.js");

async function handleUserSignup(req,res) {
    const data = req.body;

    const newUser = await User.create({
        name:data.name,
        email:data.email,
        password:data.password
    });

    return res.redirect("/login")
}


async function handleUserLogin(req,res) {
    const data = req.body;

    const prevUser = await User.findOne({
        email: data.email,
        password: data.password
    });

    if (!prevUser) {
        return res.render("login",{
            error: "Invalid email or password"
        });
    }

    const sessionId = uuidv4();
    setUser(sessionId,prevUser);
    res.cookie("uid",sessionId);
    return res.redirect("/")
}


module.exports = {handleUserSignup,handleUserLogin};