const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',   
    password: '',    
    database: 'followers_db'
});

db.connect(err => {
    if (err) throw err;
    console.log('MySQL connected...');
});

app.get('/followers', (req, res) => {
    db.query('SELECT COUNT(*) AS total FROM followers', (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ total: result[0].total });
    });
});

app.post('/followers', (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });

    const lowerEmail = email.trim().toLowerCase();

    db.query('SELECT * FROM followers WHERE email = ?', [lowerEmail], (err, results) => {
        if (err) return res.status(500).json({ error: err });
        if (results.length > 0) return res.status(400).json({ error: 'Already followed' });

        db.query('INSERT INTO followers (email) VALUES (?)', [lowerEmail], err => {
            if (err) return res.status(500).json({ error: err });
            res.json({ message: 'Followed successfully' });
        });
    });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
