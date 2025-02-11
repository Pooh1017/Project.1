document.querySelector("form").addEventListener("submit", async function(event) {
    event.preventDefault(); // ป้องกันการรีโหลดหน้า

    const email = document.querySelector("input[type='email']").value;
    const password = document.querySelector("input[type='password']").value;

    const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const result = await response.json();
    if (result.success) {
        alert("✅ Login successful!");
        window.location.href = "Main/1main.html"; // เปลี่ยนไปหน้า Dashboard
    } else {
        alert("❌ Invalid email or password!");
    }
});