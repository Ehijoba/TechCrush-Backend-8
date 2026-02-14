// Import the model functions we just finished
const urlModel = require('../models/urlModels');

// We use the built-in 'crypto' library to generate random IDs
const crypto = require('crypto'); 

// 1. Controller to Handle Form Submission (Create Short URL)
const shortenUrl = (req, res) => {
    const { originalUrl } = req.body;

    // checking if thy actually sent an url
    if (!originalUrl) {
        return res.render('index', { error: 'Please enter a valid URL', shortenedUrl: null });
    }

    try {
        // Generate a random 6-character ID (e.g., 'ab3d9z')
        const shortId = crypto.randomBytes(3).toString('hex');

        // Save it to the database using our Model
        const newUrl = urlModel.saveUrl(originalUrl, shortId);

        // Create the full link to show the user (e.g., localhost:3000/ab3d9z)
        const fullShortUrl = `${req.protocol}://${req.get('host')}/${shortId}`;

        // Send the result back to the user
        res.render('index', { shortenedUrl: fullShortUrl, error: null });
    } catch (err) {
        console.error(err);
        res.status(500).render('index', { error: 'Server Error', shortenedUrl: null });
    }
};

// 2. Controller to Handle Redirection (Visit Short URL)
const redirectUrl = (req, res) => {
    const { id } = req.params; // Get the ID from the URL

    // Ask the Model if the id is recognised
    const urlEntry = urlModel.findUrlById(id);

    if (urlEntry) {
        // If found,we send to website
        return res.redirect(urlEntry.originalUrl);
    } else {
        // If not found, 404 error shown
        return res.status(404).render('404');
    }
};

// Export both functions so the Routes can use them
module.exports = { shortenUrl, redirectUrl };