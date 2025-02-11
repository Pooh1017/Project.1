document.addEventListener("DOMContentLoaded", function () {
    const postsContainer = document.getElementById("postsContainer");

    // ✅ ฟังก์ชันโหลดโพสต์จากเซิร์ฟเวอร์
    function loadPosts(filterSpecies = null) {
        fetch("http://localhost:4000/getPosts")
            .then(response => response.json())
            .then(posts => {
                postsContainer.innerHTML = "";  // ล้างโพสต์เก่า
                
                posts.forEach(post => {
                    // ถ้ามีการเลือกประเภทสัตว์ ให้กรองเฉพาะชนิดที่เลือก
                    if (filterSpecies && post.species !== filterSpecies) {
                        return; 
                    }

                    // ✅ สร้าง element สำหรับโพสต์ใหม่
                    const postElement = document.createElement("div");
                    postElement.classList.add("card", "p-3", "mb-3", "shadow-sm");

                    // ✅ ใช้เทมเพลตสตริง (backticks) เพื่อแสดงโพสต์
                    postElement.innerHTML = `
                        <h5><strong>ชนิด:</strong> ${post.species}</h5>
                        <p><strong>สายพันธุ์:</strong> ${post.breed}</p>
                        <p><strong>อายุ:</strong> ${post.age} ปี</p>
                        <p><strong>จังหวัด:</strong> ${post.province}</p>
                        <p><strong>ประวัติฉีดวัคซีน:</strong> ${post.vaccination_history}</p>
                        <p><strong>ราคา:</strong> ${post.price} บาท</p>
                        ${post.image_url ? `<img src="http://localhost:4000${post.image_url}" style="width: 200px; height: auto;">` : ""}
                        <button class="btn btn-primary mt-2" onclick="viewDetails(${post.id})">ดูรายละเอียด</button
                    `;

                    postsContainer.appendChild(postElement);
                });
            })
            .catch(error => console.error("Error:", error));
    }

    // ✅ โหลดโพสต์ทั้งหมดเมื่อเปิดหน้าเว็บ
    loadPosts();

    // ✅ ฟังก์ชันกรองโพสต์ตามประเภทสัตว์
    window.showAnimal = function (animal) {
        loadPosts(animal);
    };

    // ✅ ฟังก์ชันเปิดหน้า "รายละเอียดโพสต์"
    window.viewDetails = function (postId) {
        window.location.href = `Post/2details.html?id=${postId}`;
    };
});
