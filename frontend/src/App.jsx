import { useState } from "react";
import {
  Send,
  Sparkles,
  Copy,
  Check,
  Trash2,
  FileText,
  KeyRound,
  HelpCircle,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import "./App.css";

function App() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState([]);

  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [pdfText, setPdfText] = useState("");
  const [pdfName, setPdfName] = useState("");

  const askAI = async () => {
    if (!prompt.trim()) return;

    const currentPrompt = prompt.trim();

    setLoading(true);
    setError("");
    setAnswer("");
    setCopied(false);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: currentPrompt,
        }),
      });

      if (!response.ok) {
        let errorMessage = "Something went wrong";

        try {
          const data = await response.json();
          errorMessage = data.detail || errorMessage;
        } catch {
          // Response wasn't JSON.
        }

        throw new Error(errorMessage);
      }

      if (!response.body) {
        throw new Error("Streaming is not supported by this response.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let fullAnswer = "";

      while (true) {
        const { value, done } = await reader.read();

        if (done) break;

        const chunk = decoder.decode(value, { stream: true });

        fullAnswer += chunk;
        setAnswer(fullAnswer);
      }

      const remainingText = decoder.decode();

      if (remainingText) {
        fullAnswer += remainingText;
        setAnswer(fullAnswer);
      }

      if (!fullAnswer.trim()) {
        throw new Error("NexaAI returned an empty response.");
      }

      setHistory((previousHistory) => [
        ...previousHistory,
        {
          id: Date.now(),
          prompt: currentPrompt,
          answer: fullAnswer,
        },
      ]);
    } catch (err) {
      setError(err.message || "Unable to connect to NexaAI.");
      setAnswer("");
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
    setCopied(false);
  };

  const copyResponse = async () => {
    if (!answer) return;

    try {
      await navigator.clipboard.writeText(answer);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setError("Unable to copy the response.");
    }
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const showHistoryItem = (item) => {
    setPrompt(item.prompt);
    setAnswer(item.answer);
    setError("");
    setCopied(false);
  };

  const uploadPDF = async () => {
    if (!selectedFile) return;

    setUploadingPdf(true);
    setError("");
    setAnswer("");
    setCopied(false);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await fetch(
        "http://127.0.0.1:8000/api/upload-pdf",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to upload PDF.");
      }

      setPdfText(data.text);
      setPdfName(data.filename);

      setPrompt("");
      setSelectedFile(null);
    } catch (err) {
      setError(err.message || "Unable to upload PDF.");
    } finally {
      setUploadingPdf(false);
    }
  };

  const analyzePDF = (action) => {
    if (!pdfText) {
      setError("Please upload a PDF first.");
      return;
    }

    setError("");
    setAnswer("");
    setCopied(false);

    let pdfPrompt = "";

    if (action === "summary") {
      pdfPrompt = `Read the following PDF content and provide a clear, concise summary.

Include:
- Main topic
- Important points
- Key conclusions

PDF content:

${pdfText}`;
    }

    if (action === "keypoints") {
      pdfPrompt = `Analyze the following PDF content and extract the most important key points.

Present the answer as clear bullet points.
Focus only on information contained in the PDF.

PDF content:

${pdfText}`;
    }

    if (action === "questions") {
      pdfPrompt = `The following content comes from a PDF.

Use this document as the primary context for answering the user's questions. Explain concepts clearly and do not invent information that is not supported by the document.

PDF content:

${pdfText}

User question:
`;
    }

    setPrompt(pdfPrompt);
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

        {/* PDF Analyzer */}
        <div className="pdf-card">
          <div className="pdf-header">
            <FileText size={20} />

            <div>
              <h3>Analyze a PDF</h3>

              <p>
                Upload a text-based PDF and analyze its content with NexaAI.
              </p>
            </div>
          </div>

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) =>
              setSelectedFile(e.target.files[0] || null)
            }
            disabled={uploadingPdf || loading}
          />

          <button
            type="button"
            className="pdf-upload-button"
            onClick={uploadPDF}
            disabled={!selectedFile || uploadingPdf || loading}
          >
            {uploadingPdf ? "Uploading..." : "Upload PDF"}
            <FileText size={18} />
          </button>

          {selectedFile && (
            <p className="selected-file">
              Selected: {selectedFile.name}
            </p>
          )}

          {pdfName && pdfText && (
            <div className="pdf-actions">
              <div className="pdf-success">
                <FileText size={18} />
                <span>{pdfName} uploaded successfully</span>
              </div>

              <div className="pdf-action-buttons">
                <button
                  type="button"
                  onClick={() => analyzePDF("summary")}
                  disabled={loading}
                >
                  <Sparkles size={17} />
                  Summarize PDF
                </button>

                <button
                  type="button"
                  onClick={() => analyzePDF("keypoints")}
                  disabled={loading}
                >
                  <KeyRound size={17} />
                  Key Points
                </button>

                <button
                  type="button"
                  onClick={() => analyzePDF("questions")}
                  disabled={loading}
                >
                  <HelpCircle size={17} />
                  Ask Questions
                </button>
              </div>
            </div>
          )}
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
            {loading ? "Generating..." : "Ask NexaAI"}
            <Send size={18} />
          </button>

          <div className="input-hint">
            Press Ctrl + Enter to submit
          </div>
        </div>

        {error && <div className="error">{error}</div>}

        {loading && !answer && (
          <div className="answer-card loading-card">
            <div className="answer-title">
              <Sparkles size={20} />
              <h2>NexaAI is thinking...</h2>
            </div>

            <p>Generating your response...</p>
          </div>
        )}

        {answer && (
          <div className="answer-card">
            <div className="answer-title">
              <Sparkles size={20} />
              <h2>NexaAI Response</h2>

              {!loading && (
                <button
                  type="button"
                  className="copy-button"
                  onClick={copyResponse}
                  title="Copy response"
                >
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                  {copied ? "Copied!" : "Copy"}
                </button>
              )}
            </div>

            <div className="markdown-content">
              <ReactMarkdown>{answer}</ReactMarkdown>
            </div>

            {loading && (
              <div className="streaming-indicator">
                Generating response...
              </div>
            )}
          </div>
        )}

        {history.length > 0 && (
          <section className="history-section">
            <div className="history-header">
              <div>
                <h2>💬 Conversation History</h2>
                <p>
                  Your previous NexaAI conversations from this session.
                </p>
              </div>

              <button
                type="button"
                className="clear-history-button"
                onClick={clearHistory}
              >
                <Trash2 size={16} />
                Clear History
              </button>
            </div>

            <div className="history-list">
              {history
                .slice()
                .reverse()
                .map((item) => (
                  <button
                    type="button"
                    className="history-item"
                    key={item.id}
                    onClick={() => showHistoryItem(item)}
                  >
                    <div className="history-question">
                      <strong>You</strong>
                      <span>{item.prompt}</span>
                    </div>

                    <div className="history-answer">
                      <strong>NexaAI</strong>
                      <span>
                        {item.answer.length > 180
                          ? `${item.answer.slice(0, 180)}...`
                          : item.answer}
                      </span>
                    </div>
                  </button>
                ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;