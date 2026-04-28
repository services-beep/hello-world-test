'use strict';

const express = require('express');

const app = express();
const PORT = 3000;

app.get('/hello', (req, res) => {
  res.status(200).json({ greeting: 'world' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    process.stdout.write(`Server running on port ${PORT}\n`);
  });
}

module.exports = app;
