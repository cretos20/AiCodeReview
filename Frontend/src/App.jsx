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
          <h1>AI Code Reviewer</h1>
        </header>

        <section className="workspace">
          <div className="left">
            <div className="code">
              <Editor
                value={code}
                onValueChange={code => setCode(code)}
                highlight={code => prism.highlight(code, prism.languages.javascript, "javascript")}
                padding={10}
                style={{
                  fontFamily: '"Fira code", "Fira Mono", monospace',
                  fontSize: 16,
                  border: "1px solid #ddd",
                  borderRadius: "5px",
                  height: "100%",
                  width: "100%"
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
          <div className="right">
            {isLoading ? (
              <div className="loading-state" role="status" aria-live="polite">
                <span className="loader" aria-hidden="true"></span>
                <span>Reviewing your code...</span>
              </div>
            ) : (
              <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
            )}
          </div>
        </section>
      </main>
    </>
  )
}



export default App
