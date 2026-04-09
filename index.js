const express = require("express");
const app = express();
require("dotenv").config({quiet:true});

const cookieParser = require("cookie-parser");
const {restrictToLoginUserOnly,userUrlsAuth} = require("./middlewares/auth.js");

const path = require("path");
app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

const urlRouter = require("./routes/url.js");
const staticrouter = require("./routes/staticRouter.js");
const userRouter = require("./routes/user.js");

const {connectToMongoDB} = require("./connection.js");
connectToMongoDB("mongodb://localhost:27017/short-url")
.then(()=>console.log("MongoDB connected"))
.catch((err)=>console.log("Error connecting to MongoDB : ",err));


app.use(express.urlencoded({extended:false}));
app.use(express.json({extended:false}));
app.use(cookieParser());


app.use("/url",restrictToLoginUserOnly,urlRouter);
app.use("/",userUrlsAuth,staticrouter);
app.use("/user",userRouter);


const PORT = 8000;
app.listen(PORT,()=>console.log(`Server running on port:${PORT}`));