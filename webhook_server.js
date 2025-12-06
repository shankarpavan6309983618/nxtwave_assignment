const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

const CSV_FILE = 'responses.csv';

function appendCSV(obj) {
  const header = ['timestamp','name','email'];
  if (!fs.existsSync(CSV_FILE)) {
    fs.writeFileSync(CSV_FILE, header.join(',') + '\\n');
  }
  const row = [ (new Date()).toISOString(), (obj.name||''), (obj.email||'') ];
  fs.appendFileSync(CSV_FILE, row.join(',') + '\\n');
}

app.post('/webhook', async (req,res) => {
  try {
    const payload = req.body;
    appendCSV(payload);

    // Optionally send confirmation email: configure SMTP below.
    // For local testing, use Ethereal or your SMTP credentials.
    // Read README for configuration instructions.
    res.json({ status: 'received', payload });
  } catch(err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, ()=> console.log('Webhook server listening on port', PORT));