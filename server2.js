const express = require("express");
const mysql = require("mysql");
const multer = require("multer");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));

// เชื่อมต่อฐานข้อมูล MySQL
const db = mysql.createConnection({
    host: "localhost",
    user: "Pro",  // เปลี่ยนเป็น user ของคุณถ้าไม่ใช่ root
    password: "1234",  // ใส่รหัสผ่านของ MySQL ถ้ามี
    database: "project.1",
});

db.connect(err => {
    if (err) {
        console.error("Database connection failed: " + err);
        return;
    }
    console.log("Connected to MySQL");
});

// ตั้งค่าการอัปโหลดรูปภาพด้วย Multer
const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});
const upload = multer({ storage });


// ✅ API บันทึกโพสต์ลง MySQL
app.post("/savePost", upload.single("image"), (req, res) => {
    const { species, breed, age, province, vaccinationHistory, price } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const sql = "INSERT INTO post (species, breed, age, province, vaccination_history, price, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)";
    db.query(sql, [species, breed, age, province, vaccinationHistory, price, imageUrl], (err, result) => {
        if (err) {
            console.error("Error inserting post:", err);
            res.status(500).json({ message: "Failed to save post" });
        } else {
            res.json({ message: "Post saved successfully" });
        }
    });
});

app.delete("/deletePost/:postId", (req, res) => {
    const postId = req.params.postId;

    // ลบโพสต์จากฐานข้อมูล
    const query = "DELETE FROM post WHERE id = ?";
    db.query(query, [postId], (err, result) => {
        if (err) {
            console.error("Error deleting post:", err);
            return res.status(500).json({ error: "Something went wrong" });
        }

        if (result.affectedRows > 0) {
            res.json({ message: "Post deleted successfully" });
        } else {
            res.status(404).json({ message: "Post not found" });
        }
    });
});

// ✅ API ดึงโพสต์ทั้งหมด
app.get("/getPosts", (req, res) => {
    db.query("SELECT * FROM post ORDER BY created_at DESC", (err, results) => {
        if (err) {
            console.error("Error fetching posts:", err);
            res.status(500).json({ message: "Failed to fetch posts" });
        } else {
            res.json(results);
        }
    });
});
//
app.get("/getPostById", (req, res) => {
    const postId = req.query.id;
    const sql = "SELECT * FROM post WHERE id = ?";
    
    db.query(sql, [postId], (err, result) => {
        if (err) {
            console.error("Error fetching post:", err);
            res.status(500).json({ error: "เกิดข้อผิดพลาดในการดึงข้อมูล" });
        } else if (result.length === 0) {
            res.status(404).json({ error: "ไม่พบโพสต์" });
        } else {
            res.json(result[0]);
        }
    });
});



// 📌 **เริ่มเซิร์ฟเวอร์**
app.listen(4000, () => {
    console.log("Server running on port 4000");
});