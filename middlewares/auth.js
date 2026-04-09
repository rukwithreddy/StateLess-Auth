const {getUser} = require("../service/auth.js");

async function restrictToLoginUserOnly(req,res,next) {

    const userUid = req.cookies?.uid;
    if (!userUid) {
        return res.redirect("/login");
    }

    const user = getUser(userUid);
    if (!user) {
        return res.redirect("/login");
    }

    req.user = user;
    next();
}

async function userUrlsAuth (req,res,next) {
    const userUid = req.cookies?.uid;
    if (userUid) {
        const user = getUser(userUid);
        if (user) {
            req.user = user;
        }
    }
    next();
}

module.exports = {restrictToLoginUserOnly,userUrlsAuth};