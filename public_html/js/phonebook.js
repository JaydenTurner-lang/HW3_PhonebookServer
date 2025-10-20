// SEARCH BUTTON CLICK
document.getElementById("searchBtn").addEventListener("click", async function() {
    const name = document.getElementById("sname").value.trim();
    const resultsDiv = document.getElementById("results");

    if (!name) {
        resultsDiv.textContent = "Please enter a name.";
        return;
    }

    resultsDiv.textContent = "Searching...";

    try {
        const response = await fetch(`/search?name=${encodeURIComponent(name)}`);
        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
            const data = await response.json();
            resultsDiv.innerHTML = `<strong>${data.name}</strong>: ${data.phone}`;
        } else {
            const text = await response.text();
            resultsDiv.textContent = text; // "Name not in phonebook"
        }
    } catch (err) {
        resultsDiv.textContent = "Error: " + err.message;
    }
});

// DISPLAY ALL BUTTON CLICK
document.getElementById("displayAllBtn").addEventListener("click", async function() {
    const resultsDiv = document.getElementById("results");
    resultsDiv.textContent = "Loading all entries...";

    try {
        const response = await fetch('/displayall');
        const data = await response.json();

        if (Array.isArray(data) && data.length > 0) {
            let html = "<ul>";
            data.forEach(entry => {
                html += `<li><strong>${entry.name}</strong>: ${entry.phone}</li>`;
            });
            html += "</ul>";
            resultsDiv.innerHTML = html;
        } else {
            resultsDiv.textContent = "No entries found.";
        }
    } catch (err) {
        resultsDiv.textContent = "Error: " + err.message;
    }
});
