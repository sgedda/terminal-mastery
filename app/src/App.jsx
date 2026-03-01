import { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import './App.css'

const CONTENT_BASE = '/content'

function App() {
  const [index, setIndex] = useState(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [markdown, setMarkdown] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${CONTENT_BASE}/index.json`)
      .then((r) => r.json())
      .then(setIndex)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (!selectedFile) {
      setMarkdown('')
      return
    }
    setMarkdown('')
    fetch(`${CONTENT_BASE}/${selectedFile}`)
      .then((r) => r.text())
      .then(setMarkdown)
      .catch((e) => setMarkdown(`Failed to load: ${e.message}`))
  }, [selectedFile])

  if (loading) return <div className="app-loading">Loading…</div>
  if (error) return <div className="app-error">Error: {error}</div>
  if (!index) return null

  return (
    <div className="app">
      <aside className="sidebar">
        <h1 className="sidebar-title">{index.title}</h1>
        <p className="sidebar-desc">Command chains for Git & Linux</p>
        <nav>
          {index.sections.map((section) => (
            <div key={section.id} className="nav-section">
              <h2 className="nav-section-title">{section.title}</h2>
              <ul className="nav-list">
                {section.items.map((item) => (
                  <li key={item.id}>
                    <button
                      className={`nav-item ${selectedFile === item.file ? 'active' : ''}`}
                      onClick={() => setSelectedFile(item.file)}
                    >
                      {item.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
      <main className="content">
        {selectedFile ? (
          <div className="markdown-body">
            <ReactMarkdown>{markdown}</ReactMarkdown>
          </div>
        ) : (
          <div className="content-placeholder">
            <p>Select a topic from the sidebar.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
