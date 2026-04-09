const jwt = require("jsonwebtoken");


function setUser(user) {
    //returns a token
    // jwt.sign({payload as object},key)
    return jwt.sign({
        _id: user._id,
        email: user.email
    },process.env.jwt_secret);
}

function getUser(token) {
    return jwt.verify(token,process.env.jwt_secret);
}

module.exports = {setUser,getUser};