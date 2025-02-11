document.addEventListener("DOMContentLoaded", function () {
    const profileForm = document.getElementById("profileForm");

    profileForm.addEventListener("submit", function (event) {
        event.preventDefault(); // ป้องกันรีโหลดหน้า

        const formData = new FormData(profileForm);

        fetch("http://localhost:3000/saveProfile", {
            method: "POST",
            body: formData,
        })
        .then(response => response.json())
        .then(data => {
            alert("บันทึกข้อมูลสำเร็จ!");
            loadProfile(); // โหลดข้อมูลใหม่
        })
        .catch(error => console.error("Error:", error));
    });

    // โหลดข้อมูลโปรไฟล์ล่าสุด
    function loadProfile() {
        fetch("http://localhost:3000/getProfile")
            .then(response => response.json())
            .then(data => {
                if (data) {
                    document.getElementById("displayFullName").textContent = data.full_name;
                    document.getElementById("displayAddress").textContent = data.address;
                    document.getElementById("displayPhone").textContent = data.phone;
                    document.getElementById("displayProfilePicture").src = data.profile_picture ? `http://localhost:3000/${data.profile_picture}` : "";
                    
                    document.getElementById("profileForm").style.display = "none";
                    document.getElementById("profileDisplayContainer").style.display = "block";
                }
            })
            .catch(error => console.error("Error:", error));
    }

    loadProfile(); // โหลดข้อมูลโปรไฟล์เมื่อเปิดหน้าเว็บ
});

document.addEventListener("DOMContentLoaded", function () {
    const profileForm = document.getElementById("profileForm");
    const profileDisplayContainer = document.getElementById("profileDisplayContainer");
    const profilePreview = document.getElementById("profilePreview");
    const displayProfilePicture = document.getElementById("displayProfilePicture");
    const displayFullName = document.getElementById("displayFullName");
    const displayAddress = document.getElementById("displayAddress");
    const displayPhone = document.getElementById("displayPhone");
    const editProfileButton = document.getElementById("editProfileButton");

    // ฟังก์ชันแสดงตัวอย่างรูปภาพที่เลือก
    function previewImage(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                profilePreview.src = e.target.result;
                profilePreview.style.display = "block";
            };
            reader.readAsDataURL(file);
        }
    }

    // ฟังก์ชันเมื่อกดปุ่ม "บันทึกข้อมูล"
    profileForm.addEventListener("submit", function (event) {
        event.preventDefault(); // ป้องกันการรีโหลดหน้า

        // ดึงค่าจากฟอร์ม
        const fullName = document.getElementById("fullName").value;
        const address = document.getElementById("address").value;
        const phone = document.getElementById("phone").value;

        // แสดงค่าที่ป้อนในส่วนโปรไฟล์
        displayFullName.textContent = fullName;
        displayAddress.textContent = address;
        displayPhone.textContent = phone;

        // แสดงรูปโปรไฟล์ที่เลือก
        if (profilePreview.src) {
            displayProfilePicture.src = profilePreview.src;
        }

        // ซ่อนฟอร์มและแสดงโปรไฟล์แทน
        profileForm.style.display = "none";
        profileDisplayContainer.style.display = "block";
    });

    // ฟังก์ชันเมื่อกดปุ่ม "แก้ไขข้อมูล"
    editProfileButton.addEventListener("click", function () {
        profileForm.style.display = "block";
        profileDisplayContainer.style.display = "none";
    });

    // แนบฟังก์ชันแสดงตัวอย่างรูปภาพกับ input file
    document.getElementById("imgs").addEventListener("change", previewImage);
});

app.put("/updateProfile", upload.single("profilePicture"), (req, res) => {
    const { id, fullName, address, phone } = req.body;
    let profilePicture = req.file ? req.file.filename : null;

    // ตรวจสอบว่ามีข้อมูลโปรไฟล์อยู่แล้วหรือไม่
    db.query("SELECT * FROM pro WHERE phone = ?", [phone], (err, results) => {
        if (err) return res.status(500).json({ message: "Database error", error: err });

        if (results.length === 0) {
            return res.status(404).json({ message: "Profile not found" });
        }

        const existingProfile = results[0];
        profilePicture = profilePicture || existingProfile.profile_picture; // ใช้รูปเดิมถ้าไม่มีการอัปโหลดใหม่

        // อัปเดตข้อมูล
        const sql = "UPDATE pro SET full_name = ?, address = ?, phone = ?, profile_picture = ? WHERE id = ?";
        db.query(sql, [fullName, address, phone, profilePicture, id], (err) => {
            if (err) return res.status(500).json({ message: "Database error", error: err });
            res.json({ message: "Profile updated successfully!" });
        });
    });
});

