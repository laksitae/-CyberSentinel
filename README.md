# 🛡️ CyberSentinel – AI Cyber Threat Intelligence Platform

An AI-powered Cyber Threat Intelligence Platform designed to analyze URLs, identify potential phishing indicators, and present security insights through an interactive dashboard.

## 📌 Project Overview

CyberSentinel is a cybersecurity project focused on identifying suspicious URL characteristics and presenting potential security risks in an easy-to-understand dashboard.

The current version provides a frontend demonstration with basic URL analysis using JavaScript. Future development will introduce machine learning-based classification, backend services, and threat intelligence integration.

## 🎯 Objectives

- Analyze URL structures for potentially suspicious indicators.
- Identify common URL warning patterns.
- Display security insights through interactive visualizations.
- Maintain a history of analyzed URLs.
- Develop a foundation for future machine learning-based threat detection.

## ✨ Features

- **Interactive Dashboard:** Displays security statistics and visual analytics.
- **URL Scanner:** Performs basic local URL pattern checks.
- **Warning Indicators:** Highlights potentially suspicious URL characteristics.
- **Scan History:** Displays previously analyzed URLs during the session.
- **Data Visualization:** Uses charts to present illustrative security statistics.
- **Responsive Interface:** Provides a dashboard layout for different screen sizes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive design |
| JavaScript | URL analysis and dashboard interactions |
| Chart.js | Data visualization |
| Python | Planned backend development |
| Flask | Planned backend framework |
| Scikit-learn | Planned machine learning integration |
| SQLite | Planned database |

## 📂 Project Structure

```text
CyberSentinel/
│
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── assets/
│
├── backend/
│   └── models/
│
├── dataset/
│
├── reports/
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Visual Studio Code
- A modern web browser
- Internet connection for loading Chart.js from its CDN

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/laksitae/-CyberSentinel.git
```

**2. Navigate to the project folder**

```bash
cd -CyberSentinel
```

**3. Open the project in VS Code**

```bash
code .
```

**4. Run the frontend**

Open `frontend/index.html` in your web browser.

You can also use the VS Code Live Server extension.

## 🔍 Current Implementation

The current demonstration scanner:

- Validates HTTP and HTTPS URL formats.
- Checks for selected URL warning indicators.
- Displays analysis results.
- Updates the scan history.
- Provides illustrative dashboard charts.

**Important:** This version performs local heuristic checks only. It does not contact websites, verify their reputation, or establish whether a URL is genuinely safe or malicious. The dashboard statistics are illustrative demo data.

## 🔮 Future Enhancements

- Develop a Python Flask backend.
- Integrate machine learning models for URL classification.
- Build a URL feature extraction module.
- Add a threat intelligence API integration.
- Store scan history using SQLite.
- Generate downloadable security reports.
- Improve dashboard analytics and reporting.

## 🎓 Project Information

**Project Name:** CyberSentinel  
**Domain:** Cybersecurity and Artificial Intelligence  
**Focus:** Cyber Threat Intelligence and URL Analysis

## 👩‍💻 Author

**Laksita E.**

Data Science Student  
Vellore Institute of Technology (VIT), Vellore

GitHub: [@laksitae](https://github.com/laksitae)

---

⭐ If you find this project interesting, consider giving the repository a star!
