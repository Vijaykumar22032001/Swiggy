const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Proxy endpoint for Zomato API
app.get('/api/categories', async (req, res) => {
  try {
    const response = await axios.get('https://developers.zomato.com/api/v2.1/categories', {
      headers: {
        'user-key': 'your-zomato-api-key', // You'll need to add your actual API key here
        'Accept': 'application/json'
      }
    });
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching from Zomato API:', error.message);
    res.status(500).json({ error: 'Failed to fetch data from external API' });
  }
});

// Generic proxy endpoint for any Swiggy/restaurant API
app.get('/api/proxy', async (req, res) => {
  try {
    const { url } = req.query;
    if (!url) {
      return res.status(400).json({ error: 'URL parameter is required' });
    }
    
    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching from API:', error.message);
    res.status(500).json({ error: 'Failed to fetch data from external API' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend proxy server running on http://localhost:${PORT}`);
});