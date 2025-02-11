document.getElementById("registerForm").addEventListener("submit", async function(event) {
    event.preventDefault(); // ป้องกันการรีโหลดหน้า

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // ตรวจสอบว่ารหัสผ่านตรงกัน
    if (password !== confirmPassword) {
        alert("❌ Passwords do not match!");
        return;
    }

    // ส่งข้อมูลไป API
    const response = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password })
    });

    const result = await response.json();
    if (result.success) {
        alert("✅ Registration successful!");
        window.location.href = "1login.html"; // ไปหน้า Login
    } else {
        alert("❌ Registration failed!");
    }
});
