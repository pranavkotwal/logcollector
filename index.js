const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 1994;
const LOG_FILE = path.join(__dirname, 'debug-logs.txt');

app.use(cors());
app.use(express.json());

app.post('/log', (req, res) => {
  const { timestamp, hypothesis, source, message, data } = req.body;

  const logEntry = [
    `[${timestamp || new Date().toISOString()}]`,
    `Hypothesis: ${hypothesis || 'N/A'}`,
    `Source: ${source || 'unknown'}`,
    `Message: ${message || ''}`,
    data ? `Data: ${JSON.stringify(data)}` : null,
    '---'
  ]
    .filter(Boolean)
    .join('\n');

  fs.appendFile(LOG_FILE, logEntry + '\n', (err) => {
    if (err) {
      console.error('Failed to write log:', err);
      return res.status(500).json({ error: 'Failed to write log' });
    }
    console.log('Log written:', message);
    res.json({ success: true });
  });
});

app.listen(PORT, () => {
  console.log(`Log collector listening on http://localhost:${PORT}`);
});
