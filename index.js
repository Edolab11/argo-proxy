const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json());

const ARGO_BASE = 'https://www.portaleargo.it/famiglia/api/v1';

app.post('/login', async (req, res) => {
  const { codiceScuola, username, password } = req.body;
  try {
    const r = await fetch(`${ARGO_BASE}/login`, {
      method: 'POST',
      headers: {
        'x-key-app': 'ax6542sdru3217t4eesd9',
        'x-version': '2.0.2',
        'x-cod-min': codiceScuola,
        'x-user-id': username,
        'x-pwd': password,
        'Content-Type': 'application/json'
      }
    });
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/compiti', async (req, res) => {
  const { codiceScuola, token } = req.query;
  try {
    const r = await fetch(`${ARGO_BASE}/compiti`, {
      headers: {
        'x-key-app': 'ax6542sdru3217t4eesd9',
        'x-version': '2.0.2',
        'x-cod-min': codiceScuola,
        'x-auth-token': token
      }
    });
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(process.env.PORT || 3000, () => console.log('Proxy avviato!'));
