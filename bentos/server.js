import express from 'express'
import cors from 'cors'
import mysql from 'mysql2'
import bodyParser from 'body-parser'
import nodemailer from 'nodemailer'

const app = express()
app.use(cors())
app.use(bodyParser.json())

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'followers_db'
})

db.connect(err => {
  if (err) throw err
  console.log('MySQL connected')
})

// Email transporter using Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'mubeenkiani0126@gmail.com',
    pass: 'azwy duio vhah incu' // Gmail App Password
  }
})

// Route: Get follower count
app.get('/followers', (req, res) => {
  db.query('SELECT COUNT(*) AS total FROM followers', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json({ total: rows[0].total })
  })
})

// Route: Add new follower
app.post('/followers', (req, res) => {
  const { email } = req.body
  const lower = email.trim().toLowerCase()

  db.query('SELECT 1 FROM followers WHERE email=?', [lower], (e, rows) => {
    if (e) return res.status(500).json({ error: e.message })

    if (rows.length) {
      return res.status(400).json({ error: 'Already followed' })
    }

    db.query('INSERT INTO followers (email) VALUES (?)', [lower], (e2) => {
      if (e2) return res.status(500).json({ error: e2.message })

      // Get updated total follower count
      db.query('SELECT COUNT(*) AS total FROM followers', (e3, result) => {
        if (e3) return res.status(500).json({ error: e3.message })

        const totalFollowers = result[0].total

        // Email message with follower count
        const mailOptions = {
          from: 'mubeenkiani0126@gmail.com',
          to: 'mubeenkiani0126@gmail.com',
          subject: 'Mubeen! You Have New Follower',
          text: `🎉 Congratulations Mubeen!\n\nYou have a new follower.\n\nEmail: ${lower}\nTotal Followers: ${totalFollowers}`
        }

        transporter.sendMail(mailOptions, (error, info) => {
          if (error) {
            console.error('Email send error:', error)
          } else {
            console.log('Notification email sent:', info.response)
          }
        })

        res.json({ message: 'Followed successfully' })
      })
    })
  })
})

// Start server
app.listen(5000, () => {
  console.log('Server listening on http://localhost:5000')
})
