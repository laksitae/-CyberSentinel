
// ==========================================
// CyberSentinel - Dashboard JavaScript
// Demo version: local URL checks only
// ==========================================

// Get HTML elements
const scanForm = document.getElementById("scanForm");
const urlInput = document.getElementById("urlInput");
const scanButton = document.getElementById("scanButton");
const scanResult = document.getElementById("scanResult");

const totalScans = document.getElementById("totalScans");
const suspiciousCount = document.getElementById("suspiciousCount");
const threatCount = document.getElementById("threatCount");
const safeCount = document.getElementById("safeCount");

const historyTable = document.getElementById("historyTable");
const clearHistory = document.getElementById("clearHistory");

// Session counters
let sessionScans = 0;
let sessionWarnings = 0;

// ==========================================
// URL Analysis (Local Demo Only)
// ==========================================

function analyzeURL(input) {
    let url;

    try {
        url = new URL(input);
    } catch {
        return {
            valid: false,
            message: "Please enter a valid URL, including https:// or http://."
        };
    }

    if (!["http:", "https:"].includes(url.protocol)) {
        return {
            valid: false,
            message: "Only HTTP and HTTPS URLs are accepted."
        };
    }

    const indicators = [];

    if (url.protocol !== "https:") {
        indicators.push("The URL does not use HTTPS.");
    }

    if (url.href.length > 100) {
        indicators.push("The URL is unusually long.");
    }

    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(url.hostname)) {
        indicators.push("The hostname uses an IP-address format.");
    }

    if (url.hostname.includes("xn--")) {
        indicators.push("The hostname contains a punycode marker.");
    }

    if (url.hostname.split(".").length > 4) {
        indicators.push("The hostname contains many subdomain levels.");
    }

    if (url.username || url.password) {
        indicators.push("The URL contains user-information fields.");
    }

    const keywords = [
        "login",
        "verify",
        "account",
        "update",
        "secure",
        "password"
    ];

    const textToCheck = (
        url.hostname + url.pathname + url.search
    ).toLowerCase();

    if (keywords.some(keyword => textToCheck.includes(keyword))) {
        indicators.push("The URL contains a commonly used account-related keyword.");
    }

    return {
        valid: true,
        indicators: indicators
    };
}

// ==========================================
// Display Analysis Result
// ==========================================

function displayResult(result, originalURL) {
    scanResult.replaceChildren();

    const heading = document.createElement("h3");
    const message = document.createElement("p");

    if (!result.valid) {
        heading.textContent = "Invalid URL";
        message.textContent = result.message;
        scanResult.append(heading, message);
        return;
    }

    if (result.indicators.length > 0) {
        heading.textContent = "Warning Indicators Found";
        sessionWarnings++;
        suspiciousCount.textContent = sessionWarnings;

        result.indicators.forEach(indicator => {
            const item = document.createElement("p");
            item.textContent = "• " + indicator;
            scanResult.appendChild(item);
        });
    } else {
        heading.textContent = "No Basic Warning Indicators Found";
        message.textContent =
            "This does not prove that the website is safe.";
        scanResult.appendChild(message);
    }

    const disclaimer = document.createElement("p");
    disclaimer.textContent =
        "Demo heuristic only — not a security verdict. No website was contacted.";

    scanResult.prepend(heading);
    scanResult.appendChild(disclaimer);

    addHistory(originalURL, result.indicators.length);
    updateCounters();
}

// ==========================================
// Scan History
// ==========================================

function addHistory(url, warningCount) {
    const row = document.createElement("tr");

    const urlCell = document.createElement("td");
    const statusCell = document.createElement("td");
    const dateCell = document.createElement("td");

    urlCell.textContent = url;

    statusCell.textContent =
        warningCount > 0 ? "Warning indicators" : "No basic indicators";

    dateCell.textContent = new Date().toLocaleString();

    row.append(urlCell, statusCell, dateCell);
    historyTable.prepend(row);
}

// ==========================================
// Update Dashboard Counters
// ==========================================

function updateCounters() {
    totalScans.textContent = sessionScans;
    threatCount.textContent = sessionWarnings;
    safeCount.textContent = sessionScans - sessionWarnings;
}

// ==========================================
// Scan Form Event
// ==========================================

scanForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const enteredURL = urlInput.value.trim();

    if (!enteredURL) {
        scanResult.textContent = "Please enter a URL first.";
        return;
    }

    const result = analyzeURL(enteredURL);

    if (result.valid) {
        sessionScans++;
    }

    displayResult(result, enteredURL);
});

// ==========================================
// Clear History
// ==========================================

clearHistory.addEventListener("click", function () {
    historyTable.replaceChildren();
});

// ==========================================
// Dashboard Charts
// ==========================================

if (typeof Chart !== "undefined") {

    // Threat trend chart
    new Chart(document.getElementById("threatChart"), {
        type: "line",
        data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [{
                label: "Illustrative warning indicators",
                data: [12, 19, 14, 25, 18, 30, 22],
                borderColor: "#38bdf8",
                backgroundColor: "rgba(56, 189, 248, 0.12)",
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

    // URL distribution chart
    new Chart(document.getElementById("distributionChart"), {
        type: "doughnut",
        data: {
            labels: ["No basic indicators", "Warning indicators"],
            datasets: [{
                data: [70, 30],
                backgroundColor: ["#22c55e", "#ef4444"],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

} else {
    console.warn("Chart.js was not loaded. Charts are unavailable.");
}

console.log("CyberSentinel dashboard loaded successfully.");
