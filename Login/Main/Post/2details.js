document.addEventListener("DOMContentLoaded", function () {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get("id");
    const postDetails = document.getElementById("postDetails");

    if (!postId) {
        postDetails.innerHTML = "<p>ไม่พบโพสต์</p>";
        return;
    }

    fetch(`http://localhost:4000/getPostById?id=${postId}`)
        .then(response => response.json())
        .then(post => {
            postDetails.innerHTML = `
                <h5><strong>ชนิด:</strong> ${post.species}</h5>
                <p><strong>สายพันธุ์:</strong> ${post.breed}</p>
                <p><strong>อายุ:</strong> ${post.age} ปี</p>
                <p><strong>จังหวัด:</strong> ${post.province}</p>
                <p><strong>ประวัติฉีดวัคซีน:</strong> ${post.vaccination_history}</p>
                <p><strong>ราคา:</strong> ${post.price} บาท</p>
                ${post.image_url ? `<img src="http://localhost:4000${post.image_url}" style="width: 300px;">` : ""}
            `;
        })
        .catch(error => {
            postDetails.innerHTML = "<p>เกิดข้อผิดพลาดในการโหลดโพสต์</p>";
            console.error("Error:", error);
        });
});