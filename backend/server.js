require('dotenv').config();
const express = require('express');
const axios = require('axios');
const crypto = require('crypto');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const SUMSUB_APP_TOKEN = process.env.SUMSUB_APP_TOKEN;
const SUMSUB_SECRET_KEY = process.env.SUMSUB_SECRET_KEY;
const SUMSUB_BASE_URL = process.env.SUMSUB_BASE_URL || 'https://api.sumsub.com';
const SUMSUB_LEVEL_NAME = process.env.SUMSUB_LEVEL_NAME || 'basic-kyc-poc';

if (!SUMSUB_APP_TOKEN || !SUMSUB_SECRET_KEY) {
  throw new Error('SUMSUB_APP_TOKEN e SUMSUB_SECRET_KEY devem estar definidos no arquivo .env');
}

function createSignature(method, url, timestamp, body = null) {
  const data = timestamp + method.toUpperCase() + url + (body ? body : '');
  return crypto.createHmac('sha256', SUMSUB_SECRET_KEY).update(data).digest('hex');
}

function createHeaders(method, url, timestamp, body = null) {
  const signature = createSignature(method, url, timestamp, body);
  return {
    'Content-Type': 'application/json',
    'X-App-Token': SUMSUB_APP_TOKEN,
    'X-App-Access-Ts': timestamp,
    'X-App-Access-Sig': signature
  };
}

app.post('/api/generate-token', async (req, res) => {
  try {
    const { userId } = req.body;
    const externalUserId = userId || `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const createApplicantUrl = `/resources/applicants?levelName=${SUMSUB_LEVEL_NAME}`;
    const applicantPayload = { externalUserId };
    const applicantBody = JSON.stringify(applicantPayload);
    
    const headers = createHeaders('POST', createApplicantUrl, timestamp, applicantBody);
    
    await axios.post(
      `${SUMSUB_BASE_URL}${createApplicantUrl}`,
      applicantPayload,
      { headers }
    );
    
    const tokenTimestamp = Math.floor(Date.now() / 1000).toString();
    const tokenPath = '/resources/accessTokens/sdk';
    
    const tokenPayload = {
      userId: externalUserId,
      levelName: SUMSUB_LEVEL_NAME,
      ttlInSecs: 600
    };
    const tokenBody = JSON.stringify(tokenPayload);
    
    const tokenHeaders = createHeaders('POST', tokenPath, tokenTimestamp, tokenBody);
    
    const tokenResponse = await axios.post(
      `${SUMSUB_BASE_URL}${tokenPath}`,
      tokenPayload,
      { headers: tokenHeaders }
    );
    
    const accessToken = tokenResponse.data.token;
    
    res.json({
      success: true,
      token: accessToken,
      userId: externalUserId
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.response?.data || error.message
    });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend Sumsub KYC está rodando' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT);

