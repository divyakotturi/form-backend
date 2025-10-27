
const mysql = require('mysql');
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

// Serve your HTML form
const path = require('path');


app.get('/', (req, res) => {res.sendFile(path.join(__dirname, 'public', 'form.html'));


});
const db = require('./db');
//app.get('/', (req, res) => {
//  res.sendFile(__dirname + '/form.html');
//});

// Handle form submission

app.post('/submit', (req, res) => {
  const { name, email, password } = req.body;
  const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
  db.query(sql, [name, email, password], (err, result) => {
    if (err) {
      console.error('Insert error:', err);
      return res.status(500).send('Database error');
    }
    res.send('Form submitted and data saved!');
  });
});
/*
app.post('/submit', (req, res) => {
  const { name, email, password } = req.body;
  console.log('Form Data:', name, email, password);
  res.send('Form submitted successfully!');
});*/


app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
