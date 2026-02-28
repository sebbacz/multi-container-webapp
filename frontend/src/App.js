import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [boxers, setBoxers] = useState([]);
  const [b1, setB1] = useState('');
  const [b2, setB2] = useState('');
  const [winner, setWinner] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/boxers')
      .then(res => res.json())
      .then(setBoxers)
      .catch(() => setError('Failed to load boxers.'));
  }, []);

  const simulate = async () => {
    setWinner('');
    setError('');
    if (b1 === b2) {
      setError('Please select two different boxers.');
      return;
    }
    try {
      const res = await fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ boxer1: Number(b1), boxer2: Number(b2) })
      });
      const data = await res.json();
      if (data.winner) setWinner(data.winner);
      else setError(data.error || 'Simulation failed.');
    } catch {
      setError('Simulation failed.');
    }
  };

  return (
    <div className="app-bg">
      <header className="header">
        <span role="img" aria-label="boxing glove">🥊</span> Boxing Match Simulator
      </header>
      <main className="container">
        <section className="sim-section">
          <h2>Simulate a Match</h2>
          <div className="sim-controls">
            <select value={b1} onChange={e => setB1(e.target.value)}>
              <option value="">Select Boxer 1</option>
              {boxers.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
            <span className="vs">vs</span>
            <select value={b2} onChange={e => setB2(e.target.value)}>
              <option value="">Select Boxer 2</option>
              {boxers.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
            <button className="button" onClick={simulate} disabled={!b1 || !b2 || b1 === b2}>
              Simulate Match
            </button>
          </div>
          {winner && <div className="winner">🏆 Winner: <b>{winner}</b></div>}
          {error && <div className="error">{error}</div>}
        </section>
        <section>
          <h2>Boxers</h2>
          <div className="boxers-table-wrap">
            <table className="boxers-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Wins</th>
                  <th>Losses</th>
                  <th>Power</th>
                  <th>Speed</th>
                </tr>
              </thead>
              <tbody>
                {boxers.map(b => (
                  <tr key={b.id}>
                    <td>{b.name}</td>
                    <td>{b.wins}</td>
                    <td>{b.losses}</td>
                    <td>{b.power}</td>
                    <td>{b.speed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <footer className="footer">
        <span>Sebastian Gondek</span>
      </footer>
    </div>
  );
}

export default App;