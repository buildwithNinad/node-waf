const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const fs = require('fs');
const rules = require('./rules/basicRules');
const { logger } = require('./logger');

const app = express();
const PORT = 8090;

// Middleware
app.use(helmet()); // Secure headers
app.use(express.json());
app.use(morgan('combined', { stream: fs.createWriteStream('./logs/access.log', { flags: 'a' }) }));

// Load IP Lists
const blacklist = JSON.parse(fs.readFileSync('blacklist.json'));
const whitelist = JSON.parse(fs.readFileSync('whitelist.json'));

// Whitelist/Blacklist Middleware
app.use((req, res, next) => {
  const normalizedIP = req.ip.replace('::ffff:', '');

if (whitelist.includes(normalizedIP)) return next();
if (blacklist.includes(normalizedIP)) {
  logger.warn(`Blocked Blacklisted IP: ${normalizedIP}`);
  return res.status(403).send('Forbidden');
}


  next();
});

// Rule-based Filtering Middleware
app.use((req, res, next) => {
  const query = JSON.stringify(req.query);
  const body = JSON.stringify(req.body);
  const combined = query + body;

  for (const rule of rules) {
    if (rule.regex.test(combined)) {
      logger.warn(`Rule Triggered [${rule.name}] - IP: ${req.ip}`);
      return res.status(403).send('Request blocked by WAF');
    }
  }

  next();
});



// Sample route
app.get('/', (req, res) => {
  res.send('Welcome to your secured app!');
});

app.listen(PORT, () => console.log(`WAF running on port ${PORT}`));
