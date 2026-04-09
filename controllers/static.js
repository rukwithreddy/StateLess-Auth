const URL = require("../models/url.js");

async function handleHome(req,res) {
    if (req.user) {
        const allurls = await URL.find({
            createdBy: req.user._id
        });
        return res.render("home",{
            urls: allurls
        });
    }

    return res.render("home");
    
}

async function handleSignup(req,res) {
    return res.render("signup");
}

async function handleLogin(req,res) {
    return res.render("login")
}

module.exports = {handleHome,handleSignup,handleLogin};

