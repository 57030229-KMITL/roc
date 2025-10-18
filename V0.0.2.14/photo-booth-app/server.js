const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json({ limit: '10mb' })); // To handle base64 image data

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Placeholder for the upload endpoint
app.post('/upload', (req, res) => {
    console.log('Received image data');
    // TODO: Add Google Drive upload logic here
    res.status(200).json({ message: 'Upload endpoint is not implemented yet.' });
});


app.listen(port, () => {
  console.log(`Photo Booth app listening at http://localhost:${port}`);
});
