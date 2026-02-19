const fileInput = document.getElementById("fileInput");
const gallery = document.getElementById("gallery");
const imageCount = document.getElementById("imageCount");
const dropArea = document.getElementById("dropArea");

let count = 0;

function updateCounter() {
    imageCount.innerText = count;
}

function createImage(src) {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = src;

    const btnDiv = document.createElement("div");
    btnDiv.className = "buttons";

    // Like Button
    let likeCount = 0;
    const likeBtn = document.createElement("button");
    likeBtn.innerText = "❤️ 0";
    likeBtn.onclick = () => {
        likeCount++;
        likeBtn.innerText = "❤️ " + likeCount;
    };

    // Delete Button
    const delBtn = document.createElement("button");
    delBtn.innerText = "🗑";
    delBtn.onclick = () => {
        gallery.removeChild(card);
        count--;
        updateCounter();
    };

    // Download Button
    const downBtn = document.createElement("button");
    downBtn.innerText = "⬇";
    downBtn.onclick = () => {
        const a = document.createElement("a");
        a.href = src;
        a.download = "image";
        a.click();
    };

    btnDiv.append(likeBtn, delBtn, downBtn);
    card.append(img, btnDiv);
    gallery.appendChild(card);

    count++;
    updateCounter();
}

fileInput.addEventListener("change", (e) => {
    Array.from(e.target.files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (event) => createImage(event.target.result);
        reader.readAsDataURL(file);
    });
});

// Drag & Drop
dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
});

dropArea.addEventListener("drop", (e) => {
    e.preventDefault();
    Array.from(e.dataTransfer.files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (event) => createImage(event.target.result);
        reader.readAsDataURL(file);
    });
});

// Dark / Light Mode
function toggleMode() {
    document.body.classList.toggle("dark");
}