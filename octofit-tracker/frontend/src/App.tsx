import { useEffect, useState } from 'react';

function App() {
  const [status, setStatus] = useState('Loading...');

  useEffect(() => {
    fetch('http://localhost:8000/api/health')
      .then((response) => response.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('Backend not reachable'));
  }, []);

  return (
    <div className="app-shell">
      <header>
        <h1>OctoFit Tracker</h1>
        <p>Modern multi-tier starter app on React 19 + Vite.</p>
      </header>
      <main>
        <section>
          <h2>Backend health</h2>
          <p>{status}</p>
        </section>
        <section>
          <p>Frontend port: 5173 · Backend port: 8000 · MongoDB port: 27017</p>
        </section>
      </main>
    </div>
  );
}

export default App;
