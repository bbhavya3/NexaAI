import { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";
import "./App.css";

function App() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const askAI = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: prompt,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Something went wrong");
      }

      setAnswer(data.answer);
    } catch (err) {
      setError(err.message || "Unable to connect to NexaAI.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      askAI();
    }
  };

  const useSuggestion = (text) => {
    setPrompt(text);
    setAnswer("");
    setError("");
  };

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <Sparkles size={24} />
          <span>NexaAI</span>
        </div>

        <p>AI-Powered Productivity Assistant</p>
      </header>

      <main className="main">
        <div className="hero">
          <Sparkles size={42} />

          <h1>How can I help you?</h1>

          <p>
            Ask questions, summarize content, generate ideas, or analyze text
            with NexaAI.
          </p>

          <div className="suggestions">
            <button
              type="button"
              onClick={() =>
                useSuggestion("Summarize this text in simple points:")
              }
            >
              📝 Summarize Text
            </button>

            <button
              type="button"
              onClick={() =>
                useSuggestion("Generate 5 creative ideas about:")
              }
            >
              💡 Generate Ideas
            </button>

            <button
              type="button"
              onClick={() =>
                useSuggestion(
                  "Analyze the following text and give key insights:"
                )
              }
            >
              🔍 Analyze Text
            </button>
          </div>
        </div>

        <div className="input-card">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask NexaAI anything..."
            rows="5"
            disabled={loading}
          />

          <button
            type="button"
            onClick={askAI}
            disabled={loading || !prompt.trim()}
          >
            {loading ? "Thinking..." : "Ask NexaAI"}
            <Send size={18} />
          </button>

          <div className="input-hint">
            Press Ctrl + Enter to submit
          </div>
        </div>

        {error && <div className="error">{error}</div>}

        {loading && (
          <div className="answer-card loading-card">
            <div className="answer-title">
              <Sparkles size={20} />
              <h2>NexaAI is thinking...</h2>
            </div>

            <p>Please wait while I generate your answer.</p>
          </div>
        )}

        {answer && !loading && (
          <div className="answer-card">
            <div className="answer-title">
              <Sparkles size={20} />
              <h2>NexaAI Response</h2>
            </div>

            <div className="markdown-content">
              <ReactMarkdown>{answer}</ReactMarkdown>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;