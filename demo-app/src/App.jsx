import { useState } from 'react'
import './App.css'

const BUILD_TIME = new Date().toLocaleString('fr-FR', {
  dateStyle: 'medium',
  timeStyle: 'medium',
})

function App() {
  const [pulses, setPulses] = useState(0)

  return (
    <div className="page">
      <div className="grid-overlay" aria-hidden="true" />

      <main className="card">
        <span className="eyebrow">DEPLOYMENT PULSE AVEC EDEN</span>

        <h1>
          Ça tourne sur <span className="accent">Vercel</span>.
        </h1>

        <p className="lead">
          Cette page a été buildée et déployée automatiquement
          au prochain <code>git push</code>.
        </p>

        <div className="stat-row">
          <div className="stat">
            <span className="stat-label">Build local</span>
            <span className="stat-value">{BUILD_TIME}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Stack</span>
            <span className="stat-value">React + Vite</span>
          </div>
        </div>

        <button className="pulse-btn" onClick={() => setPulses((p) => p + 1)}>
          <span className="dot" />
          Envoyer un pulse — {pulses}
        </button>

        <footer className="hint">
          Modifie ce texte, relance <code>git push</code>, regarde la Preview Deployment apparaître.
        </footer>
      </main>
    </div>
  )
}

export default App
