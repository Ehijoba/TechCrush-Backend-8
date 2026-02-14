const fs = require('fs');
const path = require('path');

// Point to urls.json in the data folder or root
const filePath = path.join(__dirname, '../urls.json');

// 1. READ Helper
function getAllUrls() {
    try {
        if (!fs.existsSync(filePath)) return [];
        const data = fs.readFileSync(filePath, 'utf8');
        return data.trim() ? JSON.parse(data) : [];
    } catch (error) {
        return []; // Return empty array if file breaks
    }
}

// 2. FIND Logic (Babatundey's part)
const findUrlById = (id) => {
    const urls = getAllUrls();
    // Look for the ID
    return urls.find(url => url.id === id || url.shortId === id);
};

// 3. SAVE Logic (The part Michealizzy missed)
const saveUrl = (originalUrl, shortId) => {
    const urls = getAllUrls();
    
    const newUrl = {
        id: shortId,
        originalUrl,
        createdAt: new Date().toISOString(),
        clicks: 0
    };

    urls.push(newUrl);
    
    // Save back to file
    fs.writeFileSync(filePath, JSON.stringify(urls, null, 2));
    return newUrl;
};

// Export all 3
module.exports = { getAllUrls, findUrlById, saveUrl };