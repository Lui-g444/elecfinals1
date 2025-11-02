const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/create-payment', async (req, res) => {
  try {
    const response = await axios.post(
      'https://api.paymongo.com/v1/sources',
      {
        data: {
          attributes: {
            amount: req.body.amount,
            redirect: {
              success: 'http://localhost:3000/success',
              failed: 'http://localhost:3000/failed'
            },
            type: 'gcash',
            currency: 'PHP'
          }
        }
      },
      {
        headers: {
          Authorization: `Basic ${Buffer.from(process.env.PAYMONGO_SECRET_KEY).toString('base64')}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const checkoutUrl = response.data.data.attributes.redirect.checkout_url;
    res.json({ redirect_url: checkoutUrl });
  } catch (error) {
    console.error(error.response?.data || error.message);
    console.error('PayMongo error:', error.response?.data || error.message);
res.status(500).json({ error: error.response?.data || error.message });
    res.status(500).json({ error: 'Payment creation failed' });
  }
});

app.listen(4242, () => console.log('PayMongo server running on port 4242'));