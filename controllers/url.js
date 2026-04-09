const shortid = require("shortid");
const URL = require("../models/url.js");


async function handleGenerateNewShortURL(req,res) {
    const body = req.body;
    
    if(!body.url) {
        return res.status(400).json({status:"URL is required"});
    }

    const shortID = shortid.generate();
    const n = await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory:[],
        createdBy: req.user._id
    });

    // return res.status(200).json({status:"Created",id:shortID});

    return res.render("home", {
        id: shortID
    });
}

async function handleRedirectShortURL(req,res) {
    const url = req.params.shortId;
    const updatedURL = await URL.findOneAndUpdate(
        {shortId: url},
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now()
                }
            }
        }
    );

    return res.status(300).redirect(updatedURL.redirectURL);
}

async function handleAnalyticsOfShortURL(req,res) {
    const url = req.params.shortId;
    const dataURL = await URL.findOne({
        shortId: url
    });

    return res.json({status:"success",clicks:dataURL.visitHistory.length});
}

module.exports = {handleGenerateNewShortURL,handleRedirectShortURL,handleAnalyticsOfShortURL};