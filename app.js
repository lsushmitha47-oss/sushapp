const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const port = process.env.PORT || 3000;

app.get('/', async (req, res) => {
  // simple response
  res.send('Hello from sample Node app deployed to Azure App Service!');
});

// optional: simple MySQL test route (set MYSQL_CONN env on App Service)
app.get('/dbtest', async (req, res) => {
  const connStr = process.env.MYSQL_CONN; // e.g. mysql://user:pass@host:3306/dbname
  if(!connStr) return res.status(400).send('Set MYSQL_CONN app setting with connection string');
  try {
    const conn = await mysql.createConnection(connStr);
    const [rows] = await conn.query('SELECT NOW() AS now');
    await conn.end();
    res.json(rows[0]);
  } catch (err) {
    res.status(500).send('DB error: ' + err.message);
  }
});

app.listen(port, () => console.log(`Listening on ${port}`));
