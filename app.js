const express = require('express');
const app = express();
const path = require('path');
const PORT = 3000;

// Import the Routes we created
const urlRoutes = require('./routes/url');

// 1. Setup View Engine , we used ejs
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 2. Middleware to read the form data (CRITICAL for the POST request)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));
app.use('/', urlRoutes);

// 5. Start the Server
app.listen(PORT, () => {
    console.log(`Server is running live on http://localhost:${PORT}`);
});