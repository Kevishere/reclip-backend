
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

function isValidUrl(str) {
  try {
    const url = new URL(str);
    return ['http:', 'https:'].includes(url.protocol);
  } catch (e) {
    return false;
  }
}

// Simple API endpoint – this does NOT download or bypass Instagram/Threads protections.
// It just validates the URL and returns a friendly response.
app.post('/api/process-url', (req, res) => {
  const { url } = req.body || {};
  if (!url || !isValidUrl(url)) {
    return res.status(400).json({ ok: false, message: 'Please enter a valid Instagram, Threads, or Meta video URL.' });
  }

  return res.json({
    ok: true,
    message: 'URL received! Make sure you only repost content you created or have written permission to reuse.',
    url
  });
});

app.get('/', (req, res) => {
  res.send('ReClip backend is running');
});

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
