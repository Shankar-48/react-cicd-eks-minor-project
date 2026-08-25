import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

function App() {
  return (
    <main className="page">
      <section className="card">
        <div className="badge">CI/CD • EKS</div>
        <h1>React Application Deployed Successfully</h1>
        <p>
          This application is packaged with Docker and designed to be deployed
          to Amazon EKS through a Jenkins CI/CD pipeline.
        </p>
        <div className="grid">
          <div><strong>Build</strong><span>Passed</span></div>
          <div><strong>Tests</strong><span>Passed</span></div>
          <div><strong>Security</strong><span>Scanned</span></div>
          <div><strong>Deployment</strong><span>Ready</span></div>
        </div>
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>
)
