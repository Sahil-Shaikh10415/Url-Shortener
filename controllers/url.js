const {nanoid} = require('nanoid');
const Url = require('../models/url');

async function generateShortUrl(req, res) {
    const body = req.body;
    if(!body.url) {
        return res.status(400).json({ error: 'url is required' });
    }
    const shortId = nanoid(6);
    const newUrl = new Url({
        shortId: shortId,
        redirectUrl: body.url,
        visitHistory: [],
        createdBy: req.user ? req.user._id : null
    });

    await newUrl.save();
        return res.status(201).render('home', { id: shortId, urls: [newUrl] });
}

async function handleGetAnalytics(req, res) {
    const shortId = req.params.shortId;
    const urlEntry = await Url.findOne({ shortId });

    if (!urlEntry) {
        return res.status(404).json({ error: 'Short URL not found' });
    }

    return res.json({
        totalVisits: urlEntry.visitHistory.length,
        analytics: urlEntry.visitHistory
    });
}

module.exports = {
    generateShortUrl,
    handleGetAnalytics  
};