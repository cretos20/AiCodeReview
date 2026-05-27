import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import Editor from "react-simple-code-editor"
import prism from "prismjs"
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from 'axios'
import './App.css'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function App() {
  const [code, setCode] = useState(`Write or paste your code here`)
  const [review, setReview] = useState(``)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    prism.highlightAll()
  }, [])

  async function reviewCode() {
    if (isLoading) return

    setIsLoading(true)
    setReview(``)

    try {
      const response = await axios.post(`${API_BASE_URL}/ai/get-review`, { code });
      setReview(response.data.review); // Access the 'review' property
    } catch (error) {
      console.error("Error reviewing code:", error);
      const message = error.response?.data?.error || "Could not get code review. Please try again.";
      setReview(`Error: ${message}`);
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <main>
        <header className="app-header">
          <div>
            <span className="eyebrow">AI Review Desk</span>
            <h1>Code Review Studio</h1>
          </div>
          <div className="status-pill">
            <span aria-hidden="true"></span>
            Ready
          </div>
        </header>

        <section className="workspace">
          <div className="left panel">
            <div className="panel-bar">
              <span>Editor</span>
            </div>
            <div className="code">
              <Editor
                value={code}
                onValueChange={code => setCode(code)}
                highlight={code => prism.highlight(code, prism.languages.javascript, "javascript")}
                padding={20}
                style={{
                  fontFamily: '"Fira code", "Fira Mono", monospace',
                  fontSize: 16,
                  lineHeight: 1.65,
                  height: "100%",
                  width: "100%",
                  color: "#edf3ff",
                  background: "transparent",
                  outline: "none"
                }}
              />
            </div>
            <button
              type="button"
              onClick={reviewCode}
              className="review"
              disabled={isLoading}
            >
              {isLoading ? 'Reviewing...' : 'Review'}
            </button>
          </div>
          <div className="right panel">
            <div className="panel-bar">
              <span>Review</span>
              <span>{isLoading ? 'Analyzing' : 'Output'}</span>
            </div>
            {isLoading ? (
              <div className="loading-state" role="status" aria-live="polite">
                <span className="loader" aria-hidden="true">
                  <span></span>
                </span>
                <strong>Reviewing your code</strong>
                <small>Checking structure, bugs, performance, and clarity.</small>
              </div>
            ) : !review ? (
              <div className="empty-state">
                <strong>No review yet</strong>
                <span>Run a review to see feedback here.</span>
              </div>
            ) : (
              <div className="review-content">
                <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  )
}



export default App
