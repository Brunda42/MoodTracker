import React, { useState } from 'react';
import './App.css';

const moodData = {
  happy: { emoji: '😊', color: '#f59e0b', label: 'Happy', msg: 'Radiating positivity!' },
  neutral: { emoji: '😐', color: '#64748b', label: 'Neutral', msg: 'Just cruising along.' },
  sad: { emoji: '😢', color: '#3b82f6', label: 'Sad', msg: 'It is okay to take a break.' },
  excited: { emoji: '🤩', color: '#ef4444', label: 'Excited', msg: 'Let’s goooo!' },
  stressed: { emoji: '😰', color: '#8b5cf6', label: 'Stressed', msg: 'Take a deep breath.' },
  relaxed: { emoji: '😌', color: '#10b981', label: 'Relaxed', msg: 'Peaceful vibes only.' }
};

export default function App() {
  const [mood, setMood] = useState('neutral');

  return (
    // This wrapper centers everything on the screen
    <div className="main-wrapper" style={{ backgroundColor: moodData[mood].color }}>
      <div className="mood-card">
        <h1 className="title">How are you feeling?</h1>
        <div className="emoji-container">{moodData[mood].emoji}</div>
        <p className="mood-message">{moodData[mood].msg}</p>
        
        <div className="button-grid">
          {Object.keys(moodData).map((key) => (
            <button 
              key={key} 
              onClick={() => setMood(key)} 
              className={`mood-btn ${mood === key ? 'active' : ''}`}
            >
              {moodData[key].label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}