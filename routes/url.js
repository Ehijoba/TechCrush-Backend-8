const express = require('express');
const router = express.Router();

// Import the Controller
const urlController = require('../controllers/urlController'); 

// 1. Show the Home Page
router.get('/', (req, res) => {
    res.render('index', { shortenedUrl: null, error: null });
});

// 2. Handle Form Submit
router.post('/shorten', urlController.shortenUrl);

// 3. Handle Redirect (Clicking the link)
router.get('/:id', urlController.redirectUrl);

module.exports = router;