const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
const multer = require("multer");
const path = require("path");


const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'Pro',
    password: '1234',
    database: 'project.1'
});

db.connect(err => {
    if (err) {
        console.error('❌ Database connection failed:', err);
        return;
    }
    console.log('✅ Connected to MySQL');
});

// API สำหรับ Login
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const sql = "SELECT * FROM account WHERE email = ? AND password = ?";
    
    db.query(sql, [email, password], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (results.length > 0) {
            res.json({ success: true, message: "Login successful" });
        } else {
            res.status(401).json({ success: false, message: "Invalid credentials" });
        }
    });
});

//สรา้งรหัส
app.post('/register', async (req, res) => {
    const { username, email, password } = req.body;

    const sql = "INSERT INTO account (username, email, password) VALUES (?, ?, ?)";
    db.query(sql, [username, email, password], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ success: false, message: "Error registering user" });
        }
        res.json({ success: true, message: "User registered successfully" });
    });
});

app.use(express.static("uploads"));
// ตั้งค่าการอัปโหลดไฟล์ด้วย multer
const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // ตั้งชื่อไฟล์ใหม่
    },
});
const upload = multer({ storage });

// API บันทึกข้อมูลโปรไฟล์
app.post("/saveProfile", upload.single("profilePicture"), (req, res) => {
    const { fullName, address, phone } = req.body;
    const profilePicture = req.file ? req.file.filename : null;

    const sql = "INSERT INTO pro (full_name, address, phone, profile_picture) VALUES (?, ?, ?, ?)";
    db.query(sql, [fullName, address, phone, profilePicture], (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Database error", error: err });
        }
        res.json({ message: "Profile saved successfully!", id: result.insertId });
    });
});

// API ดึงข้อมูลโปรไฟล์ล่าสุด
app.get("/getProfile", (req, res) => {
    const sql = "SELECT * FROM pro ORDER BY id DESC LIMIT 1";
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Database error", error: err });
        }
        res.json(results[0]);
    });
});
req.session.userEmail = email;
        res.json({ message: "Login successful" });

        app.get('/getPostById', (req, res) => {
            const postId = req.query.id;
            const userEmail = req.session.userEmail;  // ดึงอีเมลจาก session
        
            const query = `SELECT * FROM post WHERE id = ?`;
            
            db.query(query, [postId], (err, results) => {
                if (err) {
                    return res.status(500).json({ error: "Database error" });
                }
                const post = results[0];
        
                // เพิ่มอีเมลของผู้ใช้งานในผลลัพธ์ของโพสต์
                post.contact_email = userEmail;
        
                res.json(post);
            });
        });

app.listen(3000, () => {
    console.log('🚀 Server running on port 3000');
});



