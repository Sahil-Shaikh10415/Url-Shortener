const express = require('express');
const router = express.Router();
const Url = require('../models/url');
const { generateShortUrl, handleGetAnalytics} = require('../controllers/url');

router.post('/', generateShortUrl);

router.get('/analytics/:shortId', handleGetAnalytics);

module.exports = router;