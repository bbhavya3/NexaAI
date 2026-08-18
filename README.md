# NexaAI - AI-Powered Productivity Assistant

NexaAI is an AI-powered productivity assistant built to help users perform common knowledge and productivity tasks through a simple web interface.

It uses Google's Gemini API to provide question answering, summarization, content generation, text analysis, and document analysis.

---

## Features

### AI Productivity Tools

- Question Answering
- Text Summarization
- Content and Idea Generation
- Text Analysis
- Intelligent Suggestions
- Markdown-formatted Responses

### PDF Analysis

- Upload PDF documents
- Extract text from PDFs
- Summarize PDF content
- Extract key points
- Ask questions based on PDF content

### User Experience

- Streaming AI responses
- Loading states
- Error handling
- Copy response button
- Conversation history
- Clear conversation history
- Responsive user interface

---

## Problem Statement

Users often need to switch between different tools for summarizing information, generating ideas, analyzing text, answering questions, and understanding documents.

NexaAI combines these common productivity tasks into a single AI-powered application.

---

## Solution

NexaAI provides a centralized productivity assistant where users can:

1. Ask questions and receive AI-generated answers.
2. Summarize and analyze text.
3. Generate creative ideas.
4. Upload PDF documents for analysis.
5. Extract important information from documents.
6. View responses progressively through streaming.
7. Access previous conversations during the current session.

---

## Tech Stack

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
- Uvicorn

### AI

- Google Gemini API
- Google GenAI Python SDK

### Document Processing

- Python Multipart
- pypdf

### Development Tools

- Git
- GitHub
- Visual Studio Code

---

## System Architecture

```text
                         NexaAI
                            |
                +-----------+-----------+
                |                       |
            React.js                FastAPI
             Frontend                Backend
                |                       |
                |                +------+------+
                |                |             |
                |           AI Service    PDF Service
                |                |             |
                |                |          pypdf
                |                |
                |           Gemini API
                |                |
                +------- API Response -------+