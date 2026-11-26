const http = require("http")
const { Server } = require("socket.io")
const express = require("express")
const cors = require("cors")
const sqlite3 = require("sqlite3").verbose()
const multer = require("multer")
const path = require("path")
const fs = require("fs")

const uploadsDir = path.join(__dirname, "uploads")

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}

const app = express()
const server = http.createServer(app)

const storage = multer.diskStorage({

  destination: (req, file, cb) => {
  cb(null, uploadsDir)
},

  filename: (req, file, cb) => {

    cb(
      null,
      Date.now() +
      path.extname(file.originalname)
    )

  }

})

const upload = multer({
  storage
})



const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
})

app.use(cors())
app.use(express.json())
app.use(
  "/uploads",
  express.static("uploads")
)

// Database Connection
const dbPath = path.join(__dirname, "database.db")

console.log("Using database:", dbPath)

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.log("Database error:", err.message)
  } else {
    console.log("Connected to SQLite database")
  }
})

// Create Users Table
db.run(`

  CREATE TABLE IF NOT EXISTS users (

    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    preferredCountry TEXT,
    preferredIntake TEXT,
    cgpa TEXT,
    ieltsScore TEXT,
    bio TEXT
    

  )
    

`)
db.run(`
  ALTER TABLE users
  ADD COLUMN savedScholarships TEXT
`, () => {})

db.run(`
  ALTER TABLE users
  ADD COLUMN savedUniversities TEXT
`, () => {})

db.run(`
  ALTER TABLE users
  ADD COLUMN visaChecklist TEXT
`, () => {})

db.run(`
  ALTER TABLE users
  ADD COLUMN savedAccommodations TEXT
`, (err) => {
  if (err) {
    if (err.message.includes("duplicate column name")) {
      console.log("savedAccommodations column already exists")
    } else {
      console.log("savedAccommodations error:", err.message)
    }
  } else {
    console.log("savedAccommodations column added")
  }
})

db.run(`

  CREATE TABLE IF NOT EXISTS mentors (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    name TEXT,
    email TEXT UNIQUE,
    password TEXT,

    university TEXT,
    country TEXT,
    course TEXT,

    bio TEXT

  )

`)
db.run(`

  CREATE TABLE IF NOT EXISTS mentor_requests (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    studentEmail TEXT,

    studentName TEXT,

    mentorEmail TEXT,

    status TEXT

  )

`)
db.run(`
CREATE TABLE IF NOT EXISTS student_requests (

  id INTEGER PRIMARY KEY AUTOINCREMENT,

  senderEmail TEXT,

  senderName TEXT,

  receiverEmail TEXT,

  status TEXT

)
  `)

  db.run(`

CREATE TABLE IF NOT EXISTS messages (

  id INTEGER PRIMARY KEY AUTOINCREMENT,

  senderEmail TEXT,

  receiverEmail TEXT,

  message TEXT,

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP

)

`)

db.run(`
ALTER TABLE users
ADD COLUMN profilePhoto TEXT
`, () => {})

db.run(`
ALTER TABLE mentors
ADD COLUMN profilePhoto TEXT
`, () => {})


// Test Route
app.get("/", (req, res) => {

  res.send("Globalyn Backend Running 🚀")
})
// Signup API
app.post(
  "/signup",
  upload.single("profilePhoto"),

  (req, res) => {

    const {

      name,
      email,
      password,
      preferredCountry,
      preferredIntake

    } = req.body

    const profilePhoto = req.file
      ? `http://localhost:5000/uploads/${req.file.filename}`
      : ""

    db.run(

      `
      INSERT INTO users (

        name,
        email,
        password,
        preferredCountry,
        preferredIntake,
        profilePhoto

      )

      VALUES (?, ?, ?, ?, ?, ?)
      `,

      [

        name,
        email,
        password,
        preferredCountry,
        preferredIntake,
        profilePhoto

      ],

      function(err) {

        if (err) {

          return res.status(400).json({
            error: err.message
          })

        }

        res.json({
          message: "User registered successfully"
        })

      }

    )

  }

)

app.post(
  "/upload-profile-photo",
  upload.single("profilePhoto"),
  (req, res) => {

    if (!req.file) {
      return res.status(400).json({
        error: "No profile photo uploaded"
      })
    }

    const imageUrl =
      `http://localhost:5000/uploads/${req.file.filename}`

    res.json({
      imageUrl
    })

  }
)

app.post(
  "/update-profile-photo",
  upload.single("profilePhoto"),
  (req, res) => {

    if (!req.file) {
      return res.status(400).json({
        error: "No profile photo uploaded"
      })
    }

    const email = req.body.email

    if (!email) {
      return res.status(400).json({
        error: "Email is required"
      })
    }

    const profilePhoto =
      `http://localhost:5000/uploads/${req.file.filename}`

    db.run(
      `
      UPDATE users
      SET profilePhoto = ?
      WHERE email = ?
      `,
      [profilePhoto, email],
      function(err) {

        if (err) {
          return res.status(500).json({
            error: err.message
          })
        }

        res.json({
          message: "Photo Updated",
          profilePhoto
        })

      }
    )

  }
)

app.post(
  "/update-mentor-profile-photo",
  upload.single("profilePhoto"),
  (req, res) => {

    if (!req.file) {
      return res.status(400).json({
        error: "No profile photo uploaded"
      })
    }

    const email = req.body.email

    if (!email) {
      return res.status(400).json({
        error: "Email is required"
      })
    }

    const profilePhoto =
      `http://localhost:5000/uploads/${req.file.filename}`

    db.run(
      `
      UPDATE mentors
      SET profilePhoto = ?
      WHERE email = ?
      `,
      [profilePhoto, email],
      function (err) {

        if (err) {
          return res.status(500).json({
            error: err.message
          })
        }

        if (this.changes === 0) {
          return res.status(404).json({
            error: "Mentor not found"
          })
        }

        res.json({
          message: "Mentor Photo Updated",
          profilePhoto
        })

      }
    )

  }
)

app.post("/update-mentor-profile", (req, res) => {

  const {
    email,
    name,
    university,
    country,
    course,
    bio
  } = req.body

  if (!email) {
    return res.status(400).json({
      error: "Email is required"
    })
  }

  db.run(
    `
    UPDATE mentors
    SET
      name = ?,
      university = ?,
      country = ?,
      course = ?,
      bio = ?
    WHERE email = ?
    `,
    [
      name,
      university,
      country,
      course,
      bio,
      email
    ],
    function (err) {

      if (err) {
        return res.status(500).json({
          error: err.message
        })
      }

      if (this.changes === 0) {
        return res.status(404).json({
          error: "Mentor not found"
        })
      }

      res.json({
        message: "Mentor Profile Updated"
      })

    }
  )

})
// Mentor Signup API

app.post("/mentor-signup", 
  upload.single("profilePhoto"),
  (req, res) => {

  const {

    name,
    email,
    password,
    university,
    country,
    course,
    bio

  } = req.body

  const profilePhoto = req.file
  ? `http://localhost:5000/uploads/${req.file.filename}`
  : ""

  db.run(

    `INSERT INTO mentors (

      name,
      email,
      password,
      university,
      country,
      course,
      bio,
      profilePhoto

    )

    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,

    [

      name,
      email,
      password,
      university,
      country,
      course,
      bio,
      profilePhoto


    ],

    function(err) {

      if (err) {

        return res.status(400).json({

          error: err.message

        })
      }

      res.json({

        message:
          "Mentor registered successfully"

      })
    }
  )
})

// Mentor Login API

app.post("/mentor-login", (req, res) => {

  const { email, password } = req.body

  db.get(

    `SELECT * FROM mentors
     WHERE email = ? AND password = ?`,

    [email, password],

    (err, row) => {

      if (err) {

        return res.status(500).json({
          error: err.message
        })
      }

      if (!row) {

        return res.status(401).json({
          error: "Invalid email or password"
        })
      }

      res.json({

        message: "Login successful",

        mentor: row

      })
    }
  )
})

// Login API
app.post("/login", (req, res) => {

  const { email, password } = req.body

  const sql = `
  
    SELECT * FROM users
    WHERE email = ? AND password = ?

  `

  db.get(sql, [email, password], (err, row) => {

    if (err) {

      res.status(500).json({

        error: err.message

      })

    } else if (!row) {

      res.status(401).json({

        error: "Invalid email or password"
      })

    } else {
      console.log(row)
      res.json({

        message: "Login successful",

        user: row

      })
    }
  })
})

// Get User Data
app.get("/user/:email", (req, res) => {

  const email = req.params.email

  db.get(
    "SELECT * FROM users WHERE email = ?",
    [email],
    (err, row) => {

      if (err) {
        return res.status(500).json({
          error: err.message
        })
      }

      if (!row) {
        return res.status(404).json({
          error: "User not found"
        })
      }

      res.json(row)

    }
  )

})

app.post("/update-profile", (req, res) => {

  const {

    email,
    name,
    cgpa,
    ieltsScore,
    preferredCountry,
    preferredIntake,
    careerGoals

  } = req.body

  db.run(

    `UPDATE users
     SET

     name = ?,
     cgpa = ?,
     ieltsScore = ?,
     preferredCountry = ?,
     preferredIntake = ?,
     bio = ?

     WHERE email = ?`,

    [

      name,
      cgpa,
      ieltsScore,
      preferredCountry,
      preferredIntake,
      careerGoals,
      email

    ],

    function(error) {

      if (error) {

        return res.status(500).json({
          error: error.message
        })
      }

      res.json({
        message: "Profile Updated"
      })

    }

  )

})
app.post("/save-scholarship", (req, res) => {

  const { email, scholarship } = req.body

  db.get(

    "SELECT savedScholarships FROM users WHERE email = ?",

    [email],

    (err, row) => {

      if (err) {
        return res.status(500).json({
          error: err.message
        })
      }

      let scholarships = []

      if (row?.savedScholarships) {
        scholarships = JSON.parse(
          row.savedScholarships
        )
      }

      scholarships.push(scholarship)
      console.log("Saving:", scholarships)

      db.run(

        `UPDATE users
         SET savedScholarships = ?
         WHERE email = ?`,

        [

          JSON.stringify(
            scholarships
          ),

          email

        ],

        function(error) {

          if (error) {

            return res.status(500).json({
              error: error.message
            })
          }

          res.json({
            message:
              "Scholarship Saved",
               scholarships
          })
        }
      )
    }
  )
})
app.post("/save-university", (req, res) => {

  const { email, university } = req.body

  db.get(

    "SELECT savedUniversities FROM users WHERE email = ?",

    [email],

    (err, row) => {

      if (err) {
        return res.status(500).json({
          error: err.message
        })
      }

      let universities = []

      if (row?.savedUniversities) {
        universities = JSON.parse(
          row.savedUniversities
        )
      }
      console.log("Before Save:", row?.savedUniversities)
      if (universities.includes(university)) {
  return res.json({
    message: "University Already Saved"
  })
}
      universities.push(university)
      console.log("After Save:", universities)
      db.run(

        `UPDATE users
         SET savedUniversities = ?
         WHERE email = ?`,

        [

          JSON.stringify(
            universities
          ),

          email

        ],

        function(error) {

          if (error) {

            return res.status(500).json({
              error: error.message
            })
          }

          res.json({
            message:
              "University Saved"
          })
        }
      )
    }
  )
})

app.post("/save-accommodation", (req, res) => {

  const { email, accommodation } = req.body

  db.get(
    "SELECT savedAccommodations FROM users WHERE email = ?",
    [email],
    (err, row) => {

      if (err) {
        return res.status(500).json({
          error: err.message
        })
      }

      let accommodations = []

      if (row?.savedAccommodations) {
        try {
          accommodations = JSON.parse(
            row.savedAccommodations
          )
        } catch {
          accommodations = []
        }
      }

      // Prevent duplicate accommodation
      if (accommodations.includes(accommodation)) {
        return res.json({
          message: "Accommodation Already Saved",
          accommodations
        })
      }

      accommodations.push(accommodation)

      db.run(
        `
        UPDATE users
        SET savedAccommodations = ?
        WHERE email = ?
        `,
        [
          JSON.stringify(accommodations),
          email
        ],
        function(error) {

          if (error) {
            return res.status(500).json({
              error: error.message
            })
          }

          res.json({
            message: "Accommodation Saved",
            accommodations
          })

        }
      )

    }
  )
})

app.post("/remove-scholarship", (req, res) => {

  const { email, index } = req.body

  db.get(

    "SELECT savedScholarships FROM users WHERE email = ?",

    [email],

    (err, row) => {

      if (err) {
        return res.status(500).json({
          error: err.message
        })
      }

      let scholarships = []

      if (row?.savedScholarships) {
        scholarships = JSON.parse(
          row.savedScholarships
        )
      }

      scholarships = scholarships.filter(
        (_, i) => i !== index
      )

      db.run(

        `UPDATE users
         SET savedScholarships = ?
         WHERE email = ?`,

        [

          JSON.stringify(
            scholarships
          ),

          email

        ],

        function(error) {

          if (error) {

            return res.status(500).json({
              error: error.message
            })
          }

          res.json({
            message:
              "Scholarship Removed"
          })
        }
      )
    }
  )
})
app.post("/remove-university", (req, res) => {

  const { email, index } = req.body

  db.get(

    "SELECT savedUniversities FROM users WHERE email = ?",

    [email],

    (err, row) => {

      if (err) {
        return res.status(500).json({
          error: err.message
        })
      }

      let universities = []

      if (row?.savedUniversities) {
        universities = JSON.parse(
          row.savedUniversities
        )
      }

      universities = universities.filter(
        (_, i) => i !== index
      )

      db.run(

        `UPDATE users
         SET savedUniversities = ?
         WHERE email = ?`,

        [
          JSON.stringify(universities),
          email
        ],

        function(error) {

          if (error) {

            return res.status(500).json({
              error: error.message
            })
          }

          res.json({
            message: "University Removed"
          })
        }
      )
    }
  )
})

app.post("/remove-accommodation", (req, res) => {

  const { email, index } = req.body

  db.get(
    "SELECT savedAccommodations FROM users WHERE email = ?",
    [email],
    (err, row) => {

      if (err) {
        return res.status(500).json({
          error: err.message
        })
      }

      let accommodations = []

      if (row?.savedAccommodations) {
        try {
          accommodations = JSON.parse(
            row.savedAccommodations
          )
        } catch {
          accommodations = []
        }
      }

      accommodations = accommodations.filter(
        (_, i) => i !== index
      )

      db.run(
        `
        UPDATE users
        SET savedAccommodations = ?
        WHERE email = ?
        `,
        [
          JSON.stringify(accommodations),
          email
        ],
        function(error) {

          if (error) {
            return res.status(500).json({
              error: error.message
            })
          }

          res.json({
            message: "Accommodation Removed",
            accommodations
          })

        }
      )

    }
  )
})

app.get("/get-mentors", (req, res) => {

  db.all(

    "SELECT * FROM mentors",

    [],

    (err, rows) => {

      if (err) {

        return res.status(500).json({
          error: err.message
        })
      }

      res.json(rows)

    }
  )
})
app.post("/send-request", (req, res) => {

  const {

    studentEmail,
    studentName,
    mentorEmail

  } = req.body

  db.get(

    `SELECT * FROM mentor_requests
     WHERE studentEmail = ?
     AND mentorEmail = ?`,

    [

      studentEmail,
      mentorEmail

    ],

    (err, row) => {
      if (row) {

  if (row.status === "rejected") {

    db.run(

      `UPDATE mentor_requests
       SET status = 'pending'
       WHERE id = ?`,

      [row.id],

      function(error) {

        if (error) {

          return res.status(500).json({
            error: error.message
          })
        }

        res.json({
          message: "Request sent successfully"
        })
      }
    )

    return
  }

  return res.json({
    message: "Request already sent"
  })
}

      if (row) {

        return res.json({

          message:
            "Request already sent"

        })
      }

      db.run(

        `INSERT INTO mentor_requests (

          studentEmail,
          studentName,
          mentorEmail,
          status

        )

        VALUES (?, ?, ?, ?)`,

        [

          studentEmail,
          studentName,
          mentorEmail,
          "pending"

        ],

        function(error) {

          if (error) {

            return res.status(500).json({

              error:
                error.message

            })
          }

          res.json({

            message:
              "Request sent successfully"

          })
        }
      )
    }
  )
})

app.get(
  "/mentor-requests/:email",
  (req, res) => {

    const mentorEmail = req.params.email

    db.all(
      `
      SELECT
        mentor_requests.*,
        users.profilePhoto

      FROM mentor_requests

      LEFT JOIN users
      ON mentor_requests.studentEmail = users.email

      WHERE mentor_requests.mentorEmail = ?
      AND mentor_requests.status = 'pending'
      `,

      [mentorEmail],

      (err, rows) => {

        if (err) {
          return res.status(500).json({
            error: err.message
          })
        }

        res.json(rows)

      }
    )
  }
)
app.post("/accept-request", (req, res) => {

  const { requestId } = req.body

  db.run(

    `UPDATE mentor_requests
     SET status = 'accepted'
     WHERE id = ?`,

    [requestId],

    function(err) {

      if (err) {

        return res.status(500).json({
          error: err.message
        })
      }

      res.json({
        message: "Request Accepted"
      })
    }
  )
})

app.post("/reject-request", (req, res) => {

  const { requestId } = req.body

  db.run(

    `UPDATE mentor_requests
     SET status = 'rejected'
     WHERE id = ?`,

    [requestId],

    function(err) {

      if (err) {

        return res.status(500).json({
          error: err.message
        })
      }

      res.json({
        message: "Request Rejected"
      })
    }
  )
})

app.get(
  "/student-requests/:email",

  (req, res) => {

    db.all(

      `SELECT * FROM mentor_requests
       WHERE studentEmail = ?`,

      [req.params.email],

      (err, rows) => {

        if (err) {

          return res.status(500).json({
            error: err.message
          })
        }

        res.json(rows)

      }
    )
  }
)
app.get(
  "/connected-mentors/:studentEmail",

  (req, res) => {

    db.all(

      `SELECT mentors.*
       FROM mentor_requests

       JOIN mentors

       ON mentor_requests.mentorEmail =
       mentors.email

       WHERE
       mentor_requests.studentEmail = ?
       AND mentor_requests.status = 'accepted'`,

      [req.params.studentEmail],

      (err, rows) => {

        if (err) {

          return res.status(500).json({
            error: err.message
          })
        }

        res.json(rows)

      }
    )
  }
)

app.get("/get-students", (req, res) => {

  db.all(

    "SELECT * FROM users",

    [],

    (err, rows) => {

      if (err) {
        return res.status(500).json({
          error: err.message
        })
      }

      res.json(rows)

    }

  )

})
app.post("/send-student-request", (req, res) => {

  const {
    senderEmail,
    senderName,
    receiverEmail
  } = req.body

  db.get(

    `
    SELECT *
    FROM student_requests
    WHERE senderEmail = ?
    AND receiverEmail = ?
    `,

    [senderEmail, receiverEmail],

    (err, row) => {

      if (row) {

        return res.json({
          message: "Already Connected"
        })

      }

      db.run(

        `
        INSERT INTO student_requests
        (
          senderEmail,
          senderName,
          receiverEmail,
          status
        )
        VALUES (?, ?, ?, ?)
        `,

        [
          senderEmail,
          senderName,
          receiverEmail,
          "pending"
        ],

        () => {

          res.json({
            message: "Request sent"
          })

        }

      )

    }

  )

})

app.get(
  "/student-received-requests/:email",
  (req, res) => {

    const email = req.params.email

    db.all(
      `
      SELECT
        student_requests.*,
        users.profilePhoto
      FROM student_requests

      LEFT JOIN users
      ON student_requests.senderEmail = users.email

      WHERE student_requests.receiverEmail = ?
      AND student_requests.status = 'pending'
      `,

      [email],

      (err, rows) => {

        if (err) {
          return res.status(500).json({
            error: err.message
          })
        }

        res.json(rows)

      }
    )

  }
)
app.post("/accept-student-request", (req, res) => {

  const { requestId } = req.body

  db.run(

    `
    UPDATE student_requests
    SET status = 'accepted'
    WHERE id = ?
    `,

    [requestId],

    () => {

      res.json({
        message: "Request accepted"
      })

    }

  )

})

app.post("/reject-student-request", (req, res) => {

  const { requestId } = req.body

  db.run(

    `
    UPDATE student_requests
    SET status = 'rejected'
    WHERE id = ?
    `,

    [requestId],

    () => {

      res.json({
        message: "Request rejected"
      })

    }

  )

})

app.get(
  "/student-sent-requests/:email",
  (req, res) => {

    db.all(

      `
      SELECT *
      FROM student_requests

      WHERE senderEmail = ?
      AND status = 'pending'
      `,

      [req.params.email],

      (err, rows) => {

        if (err) {

          return res.status(500).json({
            error: err.message
          })

        }

        res.json(rows)

      }

    )

  }
)

app.get(
  "/accepted-student-connections/:email",
  (req, res) => {

    const email =
      req.params.email

    db.all(

      `
      SELECT *
      FROM student_requests

      WHERE
      (
        senderEmail = ?
        OR
        receiverEmail = ?
      )

      AND status = 'accepted'
      `,

      [email, email],

      (err, rows) => {

        if (err) {

          return res.status(500).json({
            error: err.message
          })

        }

        res.json(rows)

      }

    )

  }
)

app.get(
  "/connected-students/:email",
  (req, res) => {

    const email = req.params.email

    db.all(

      `
      SELECT *
      FROM users

      WHERE email IN (

        SELECT senderEmail
        FROM student_requests

        WHERE receiverEmail = ?
        AND status = 'accepted'

        UNION

        SELECT receiverEmail
        FROM student_requests

        WHERE senderEmail = ?
        AND status = 'accepted'

      )
      `,

      [email, email],

      (err, rows) => {

        if (err) {

          return res.status(500).json({
            error: err.message
          })

        }

        res.json(rows)

      }

    )

  }
)

app.post("/send-message", (req, res) => {

  const {
    senderEmail,
    receiverEmail,
    message
  } = req.body

  db.run(

    `
    INSERT INTO messages
    (
      senderEmail,
      receiverEmail,
      message
    )
    VALUES (?, ?, ?)
    `,

    [
      senderEmail,
      receiverEmail,
      message
    ],

    (err) => {

      if (err) {

        return res.status(500).json({
          error: err.message
        })

      }

      res.json({
        message: "Message Sent"
      })

    }

  )

})

app.get(
  "/messages/:user1/:user2",

  (req, res) => {

    const {
      user1,
      user2
    } = req.params

    db.all(

      `
      SELECT *
      FROM messages

      WHERE

      (
        senderEmail = ?
        AND receiverEmail = ?
      )

      OR

      (
        senderEmail = ?
        AND receiverEmail = ?
      )

      ORDER BY id ASC
      `,

      [
        user1,
        user2,
        user2,
        user1
      ],

      (err, rows) => {

        if (err) {

          return res.status(500).json({
            error: err.message
          })

        }

        res.json(rows)

      }

    )

  }
)

app.get(
  "/connected-mentor-students/:mentorEmail",
  (req, res) => {

    db.all(

      `
      SELECT users.*

      FROM mentor_requests

      JOIN users

      ON mentor_requests.studentEmail =
      users.email

      WHERE
      mentor_requests.mentorEmail = ?
      AND mentor_requests.status = 'accepted'
      `,

      [req.params.mentorEmail],

      (err, rows) => {

        if (err) {

          return res.status(500).json({
            error: err.message
          })

        }

        res.json(rows)

      }

    )

  }
)

// Server ==========

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id)

  // =========================
  // REGISTER USER
  // =========================
  socket.on("register_user", (email) => {
    if (!email) return

    socket.join(`user_${email}`)

    console.log(`Socket registered for: ${email}`)
  })

  // =========================
  // EXISTING CHAT MESSAGES
  // =========================
  socket.on("send_message", (data) => {
    socket.broadcast.emit("receive_message", data)
  })

  // =========================
  // VIDEO CALL
  // =========================

  // Caller sends call request + WebRTC offer
  socket.on("call_user", (data) => {
    const { to, from, offer, callerName, callerPhoto } = data

    if (!to || !from || !offer) return

    io.to(`user_${to}`).emit("incoming_call", {
      from,
      offer,
      callerName,
    callerPhoto,
    })

    console.log(`Video call: ${from} → ${to}`)
  })

  // Receiver accepts call and sends WebRTC answer
  socket.on("call_accepted", (data) => {
    const { to, from, answer } = data

    if (!to || !from || !answer) return

    io.to(`user_${to}`).emit("call_accepted", {
      from,
      answer,
    })

    console.log(`Call accepted: ${from} → ${to}`)
  })

  // Send ICE candidates
  socket.on("ice_candidate", (data) => {
    const { to, from, candidate } = data

    if (!to || !from || !candidate) return

    io.to(`user_${to}`).emit("ice_candidate", {
      from,
      candidate,
    })
  })

  // Reject call
  socket.on("call_rejected", (data) => {
    const { to, from } = data

    if (!to || !from) return

    io.to(`user_${to}`).emit("call_rejected", {
      from,
    })
  })

  // End call
  socket.on("call_ended", (data) => {
    const { to, from } = data

    if (!to || !from) return

    io.to(`user_${to}`).emit("call_ended", {
      from,
    })
  })

  // =========================
  // DISCONNECT
  // =========================
  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id)
  })
})
// connection end  ========
server.listen(5000, () => {

  console.log(
    "Server running on port 5000"
  )

})