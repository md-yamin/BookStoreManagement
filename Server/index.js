require('dotenv').config()
const express = require('express')
const cors = require('cors')
const mysql = require('mysql2')
const bcrypt = require('bcrypt')

const app = express()
const port = process.env.PORT || 5000

app.use(cors())
app.use(express.json())


const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME
})

db.connect(err => {
  if (err) console.error(err)
  else console.log("MySQL Connected")
})




app.post('/register', async (req, res) => {
  const { email, password } = req.body

  const hashed = await bcrypt.hash(password, 10)

  db.query(
    "INSERT INTO users (email, password) VALUES (?, ?)",
    [email, hashed],
    (err, result) => {
      if (err) return res.status(400).send({ error: "User exists" })
      res.send({ success: true })
    }
  )
})


app.post('/login', (req, res) => {
  const { email, password } = req.body

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, data) => {
      if (data.length === 0) {
        return res.status(404).send({ error: "User not found" })
      }

      const valid = await bcrypt.compare(password, data[0].password)

      if (!valid) return res.status(401).send({ error: "Wrong password" })

      res.send({ email: data[0].email })
    }
  )
})




app.get('/blogs', (req, res) => {
  db.query("SELECT * FROM blogs", (err, data) => {
    res.send(data)
  })
})


app.get('/blogs/:id', (req, res) => {
  db.query("SELECT * FROM blogs WHERE id=?", [req.params.id], (err, data) => {
    res.send(data[0])
  })
})


app.post('/blogs', (req, res) => {
  const blog = req.body

  db.query("INSERT INTO blogs SET ?", blog, (err, result) => {
    res.send(result)
  })
})


app.delete('/blogs/:id', (req, res) => {
  const { email } = req.body

  db.query("SELECT * FROM blogs WHERE id=?", [req.params.id], (err, data) => {
    if (data[0].userEmail !== email) {
      return res.status(403).send({ error: "Not allowed" })
    }

    db.query("DELETE FROM blogs WHERE id=?", [req.params.id], (err, result) => {
      res.send(result)
    })
  })
})


app.patch('/blogs/:id', (req, res) => {
  const b = req.body

  db.query("SELECT * FROM blogs WHERE id=?", [req.params.id], (err, data) => {
    if (data[0].userEmail !== b.email) {
      return res.status(403).send({ error: "Not allowed" })
    }

    db.query(
      `UPDATE blogs SET 
      name=?, title=?, image=?, email=?, short_description=?, 
      detailed_description=?, category=?, userEmail=?, userImg=?, time=? 
      WHERE id=?`,
      [
        b.name, b.title, b.image, b.email,
        b.short_description, b.detailed_description,
        b.category, b.userEmail, b.userImg, b.time,
        req.params.id
      ],
      (err, result) => res.send(result)
    )
  })
})


app.get('/comments/:blogId', (req, res) => {
  db.query("SELECT * FROM comments WHERE blogId=?", [req.params.blogId], (err, data) => {
    res.send(data)
  })
})

app.post('/comments', (req, res) => {
  db.query("INSERT INTO comments SET ?", req.body, (err, result) => {
    res.send(result)
  })
})

/* ================= WISHLIST ================= */

app.get('/wishlist/:email', (req, res) => {
  db.query("SELECT * FROM wishlist WHERE wishReq=?", [req.params.email], (err, data) => {
    res.send(data)
  })
})

app.post('/wishlist', (req, res) => {
  db.query("INSERT INTO wishlist SET ?", req.body, (err, result) => {
    res.send(result)
  })
})

app.delete('/wishlist/id/:id', (req, res) => {
  db.query("DELETE FROM wishlist WHERE id=?", [req.params.id], (err, result) => {
    res.send(result)
  })
})

/* ================= SERVER ================= */

app.get('/', (req, res) => {
  res.send('Server running 🚀')
})

app.listen(port, () => {
  console.log(`Server running on ${port}`)
})