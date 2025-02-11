document.addEventListener("DOMContentLoaded", function () {
    const postForm = document.getElementById("postForm");
    const postList = document.getElementById("postList");

    // ฟังก์ชันแสดงภาพตัวอย่าง
    document.getElementById("imageUpload").addEventListener("change", function (event) {
        const preview = document.getElementById("imagePreview");
        preview.innerHTML = "";
        const file = event.target.files[0];
        if (file) {
            const img = document.createElement("img");
            img.src = URL.createObjectURL(file);
            img.style.width = "150px";
            preview.appendChild(img);
        }
    });

    // ✅ เมื่อกดปุ่มโพสต์
    postForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = new FormData();
        formData.append("species", document.getElementById("species").value);
        formData.append("breed", document.getElementById("breed").value);
        formData.append("age", document.getElementById("age").value);
        formData.append("province", document.getElementById("province").value);
        formData.append("vaccinationHistory", document.getElementById("vaccinationHistory").value);
        formData.append("price", document.getElementById("price").value);
        formData.append("image", document.getElementById("imageUpload").files[0]);

        fetch("http://localhost:4000/savePost", {
            method: "POST",
            body: formData,
        })
        .then(response => response.json())
        .then(data => {
            alert("โพสต์สำเร็จ!");
            loadPosts(); // โหลดโพสต์ใหม่
            postForm.reset();
            document.getElementById("imagePreview").innerHTML = ""; // ล้างภาพตัวอย่าง
        })
        .catch(error => console.error("Error:", error));
    });

    // ✅ โหลดโพสต์จากเซิร์ฟเวอร์
    function loadPosts() {
        fetch("http://localhost:4000/getPosts")
            .then(response => response.json())
            .then(posts => {
                postList.innerHTML = "";
                posts.forEach(post => {
                    const postElement = document.createElement("div");
                    postElement.classList.add("card", "p-3", "mb-3", "shadow-sm");

                    // ใช้เทมเพลตสตริง (backticks)
                    postElement.innerHTML = `
                        <h5><strong>ชนิด:</strong> ${post.species}</h5>
                        <p><strong>สายพันธุ์:</strong> ${post.breed}</p>
                        <p><strong>อายุ:</strong> ${post.age} ปี</p>
                        <p><strong>จังหวัด:</strong> ${post.province}</p>
                        <p><strong>ประวัติฉีดวัคซีน:</strong> ${post.vaccination_history}</p>
                        <p><strong>ราคา:</strong> ${post.price} บาท</p>
                        ${post.image_url ? `<img src="http://localhost:4000${post.image_url}" style="width: 200px;">` : ""}
                        <button class="btn btn-danger mt-2" onclick="deletePost(${post.id})">ลบโพสต์</button>
                    `;
                    postList.appendChild(postElement);
                });
            })
            .catch(error => console.error("Error:", error));
    }
     // ✅ ฟังก์ชันลบโพสต์
     window.deletePost = function(postId) {
        if (confirm("คุณต้องการลบโพสต์นี้หรือไม่?")) {
            fetch(`http://localhost:4000/deletePost/${postId}`, {
                method: "DELETE",
            })
            .then(response => response.json())
            .then(data => {
                alert("โพสต์ถูกลบแล้ว!");
                loadPosts(); // โหลดโพสต์ใหม่หลังจากลบ
            })
            .catch(error => console.error("Error:", error));
        }
    };

    loadPosts(); // โหลดโพสต์เมื่อเปิดหน้าเว็บ
});
