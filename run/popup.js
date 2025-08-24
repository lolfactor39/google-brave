const fileInput = document.getElementById("fileInput");
const clearBtn = document.getElementById("clearBtn");

fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function() {
        const imageData = reader.result;
        chrome.storage.local.set({ googleBg: imageData }, () => {
            alert("Background saved! Refresh Google.com to see it.");
        });
    };
    reader.readAsDataURL(file);
});

clearBtn.addEventListener("click", () => {
    chrome.storage.local.remove("googleBg", () => {
        alert("Background cleared! Refresh Google.com.");
    });
});
