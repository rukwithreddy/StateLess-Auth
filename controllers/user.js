const User = require("../models/users.js");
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

    const token = setUser(prevUser);
    res.cookie("uid",token);
    return res.redirect("/")
}


module.exports = {handleUserSignup,handleUserLogin};