# 🧠 Market Fit Intelligence Platform

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg?cacheSeconds=2592000)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react&logoColor=black)
![FastAPI](https://img.shields.io/badge/FastAPI-0.100.0-009688?logo=fastapi&logoColor=white)

> An AI-powered, full-stack Market Fit Intelligence Platform designed to instantly validate startup and product ideas through deep competitive analysis, pricing strategy mapping, and live user sentiment extraction.

---

## 📖 Table of Contents
- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [Tech Stack Architecture](#-tech-stack-architecture)
- [System Workflow](#-system-workflow)
- [Offline Fallback Mechanics](#-offline-fallback-mechanics)
- [Folder Structure](#-folder-structure)
- [Installation & Setup](#-installation--setup)
- [API Reference](#-api-reference)

---

## 💡 About the Project
Validating a startup idea usually takes weeks of manual web scraping, competitor research, and user interviews. **Market Fit Intelligence** compresses this process into seconds. By simply inputting a one-line startup idea, the platform automatically scrapes the web for competitors, analyzes Reddit for user complaints, evaluates market pricing, and synthesizes the data using AI into a comprehensive, beautifully visualized dashboard.

## ✨ Key Features

*   **🔒 Secure Authentication:** Built-in user registration and session-based login logic.
*   **⚡ One-Line Idea Input:** A frictionless entry point for evaluating any business idea.
*   **🔍 Intelligence Scraping Engine:** Integrates the Tavily Search API to dynamically execute structured queries across the web, capturing live market signals.
*   **🛡️ Guardrails Layer:** A stringent filtering mechanism that removes duplicate URLs, spam, and empty snippets, guaranteeing that all analysis is evidence-backed.
*   **📊 Dynamic Visualization Dashboard:** 
    *   **Verdict & Score:** Immediate "Build vs. Pivot" recommendations.
    *   **Competitor Matrix:** Strengths and weaknesses of the current market leaders.
    *   **Pricing Intelligence:** Calculated average market pricing and monetization strategy.
    *   **Pain Point Clusters:** Grouped user complaints extracted from the web.
    *   **Feature Gaps:** Missing features in current solutions.
    *   **Live Evidence Feed:** Clickable citations linking back to the raw source data.
*   **💬 Conversational AI Advisor:** A fully integrated chat assistant allowing users to perform interactive Q&A directly against the generated market report.

---

## 🛠️ Tech Stack Architecture

**Frontend:**
- [React](https://reactjs.org/) (Vite)
- [Tailwind CSS v3.x](https://tailwindcss.com/) for a sleek, glassmorphism dark-mode UI.

**Backend:**
- [Python 3.10+](https://www.python.org/)
- [FastAPI](https://fastapi.tiangolo.com/) for high-performance, asynchronous REST endpoints.
- [Uvicorn](https://www.uvicorn.org/) as the ASGI web server.

**AI & Third-Party APIs:**
- [OpenAI API](https://openai.com/) (gpt-3.5-turbo) for natural language processing and JSON structuring.
- [Tavily Search API](https://tavily.com/) for precise web scraping and intelligence gathering.

---

## ⚙️ System Workflow
1. **Input:** User enters an idea (e.g., *"AI-powered lecture summarizer"*).
2. **Expansion:** `query_expander.py` generates structured search queries.
3. **Scraping:** `scraper.py` queries the web for competitors, reviews, and complaints.
4. **Filtering:** `guardrails.py` sanitizes the raw scraped data.
5. **Analysis:** `analyzer.py` feeds the clean data to an LLM, requesting a strictly formatted JSON report.
6. **Presentation:** The React frontend parses the JSON into an interactive, animated dashboard.

---

## 🛡️ Offline Fallback Mechanics (Demo-Proofing)

To guarantee stability during live presentations or hackathon stages, the platform features a highly robust fallback architecture if API keys are missing or rate-limited:

1.  **Deterministic Hash Generation (`analyzer.py`):** 
    If the OpenAI API is unreachable, the system executes an MD5 hash on the exact idea string. This hash is mathematically converted into opportunity scores, pricing, and realistic competitor names. This guarantees that entering the same idea twice yields the exact same dynamic-looking results, ensuring 100% demo stability.
2.  **Regex Intent-Matching Agent (`chat_agent.py`):** 
    If the LLM is offline, the conversational AI degrades gracefully into an advanced Natural Language Regular Expression engine. It detects user intent (e.g., matching words like `price`, `monetize`, `cost`) and dynamically constructs a conversational response using the live JSON data from the report.

---

## 📁 Folder Structure

```text
market-fit-intelligence/
├── backend/
│   ├── .env                 # API Keys
│   ├── main.py              # FastAPI orchestration routes
│   ├── auth.py              # User authentication logic
│   ├── query_expander.py    # Query generation logic
│   ├── scraper.py           # Web scraping & Tavily integration
│   ├── guardrails.py        # Data sanitization & filtering
│   ├── analyzer.py          # AI JSON Generation & Hash Fallbacks
│   └── chat_agent.py        # Conversational AI logic
└── frontend/
    ├── src/
    │   ├── App.jsx          # Main application & routing state
    │   ├── index.css        # Tailwind config & custom animations
    │   └── components/
    │       ├── Auth.jsx             # Login & Registration
    │       ├── Dashboard.jsx        # Grid Layout
    │       ├── CompetitorMatrix.jsx # Data Table
    │       ├── EvidenceFeed.jsx     # Live Citations
    │       └── ChatAssistant.jsx    # Interactive AI Chat
    ├── tailwind.config.js
    └── package.json
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)

### 1. Backend Initialization
Navigate to the backend directory and install the required Python packages:
```bash
cd backend
pip install -r requirements.txt
```
*(Optional) Create a `.env` file in the `backend` directory to enable real AI capabilities:*
```env
TAVILY_API_KEY=your_tavily_key
OPENAI_API_KEY=your_openai_key
```
Start the local server:
```bash
python -m uvicorn main:app --reload
```
*The backend will boot up at `http://127.0.0.1:8000`*

### 2. Frontend Initialization
Open a new terminal, navigate to the frontend directory, and install dependencies:
```bash
cd frontend
npm install
```
Start the Vite development server:
```bash
npm run dev
```
*The application will boot up at `http://localhost:5173`*

---

## 🔌 API Reference

### User Authentication
- `POST /register`: Accepts `{"username", "password"}`. Returns a mock session token.
- `POST /login`: Accepts `{"username", "password"}`. Returns a mock session token.

### Core Intelligence
- `POST /analyze`: Accepts `{"idea": "string"}`. Orchestrates the entire pipeline and returns a massive structured JSON object containing verdict, scores, competitors, and evidence.
- `POST /chat`: Accepts `{"question": "string", "report": {object}}`. Returns an intelligent contextual string answer based purely on the provided report.

---
*Built for the future of rapid product validation.*
