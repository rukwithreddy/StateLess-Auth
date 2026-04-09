const express = require("express");
const {handleGenerateNewShortURL,handleRedirectShortURL,handleAnalyticsOfShortURL} = require("../controllers/url.js");

const router = express.Router();

router.post("/",handleGenerateNewShortURL);

router.get("/:shortId",handleRedirectShortURL);

router.get("/analytics/:shortId",handleAnalyticsOfShortURL);



module.exports = router;