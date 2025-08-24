// Wait until body exists
function applyBackground() {
    const body = document.body;
    if (!body) {
        setTimeout(applyBackground, 100);
        return;
    }

    // Apply custom background
    chrome.storage.local.get("googleBg", (data) => {
        if (data.googleBg) {
            body.style.backgroundImage = `url(${data.googleBg})`;
            body.style.backgroundSize = "cover";
            body.style.backgroundPosition = "center";
        } else {
            body.style.backgroundImage = "";
        }
    });

    // Make the search container semi-transparent
    const searchForm = document.getElementById("searchform");
    if (searchForm) {
        searchForm.style.backgroundColor = "rgba(255,255,255,0.8)";
        searchForm.style.borderRadius = "8px";
    }

    // Focus the search input
    const searchInput = document.querySelector('input[name="q"]');
    if (searchInput) {
        searchInput.value = ""; // Clear
        searchInput.focus();
    } else {
        setTimeout(applyBackground, 100); // Retry if input not ready
    }
}

// Run after DOM is ready
window.addEventListener("load", applyBackground);
