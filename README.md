# NexaAI 🤖

NexaAI is an AI-Powered Productivity Assistant that helps users with everyday knowledge and productivity tasks using Google's Gemini AI.

## 🚀 Features

- 💬 Question Answering
- 📝 Text Summarization
- 💡 Content and Idea Generation
- 🔍 Text Analysis
- 🧠 Intelligent Suggestions
- ⚡ Loading States
- 🛡️ Proper Error Handling
- 📄 Markdown-formatted AI Responses
- 🔐 Secure API-key handling using environment variables
- 🎨 Modern and responsive user interface

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Lucide React
- React Markdown

### Backend
- Python
- FastAPI
- Pydantic

### AI
- Google Gemini API

### Development Tools
- Git
- GitHub
- VS Code

## 🏗️ Project Architecture

```text
NexaAI/
│
├── backend/
│   ├── api/
│   │   └── routes.py
│   │
│   ├── services/
│   │   └── ai_service.py
│   │
│   ├── utils/
│   │   └── config.py
│   │
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── README.md
└── .env