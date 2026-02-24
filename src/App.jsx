import { useState } from 'react';
import { skills } from './data';
import './App.css';

export default function App() {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % skills.length);
  };

  const handleBack = () => {
    setIndex((prev) => (prev - 1 + skills.length) % skills.length);
  };

  const currentSkill = skills[index];

  return (
    <div className="app-container">
      <div className="card">
        <header>
          <h1>10 Things that Require Zero Talent</h1>
          <p className="subtitle">by Sophia Pineda</p>
        </header>

        <div className="content">
          <img src={currentSkill.image} alt={currentSkill.skill} />
          <h2>{currentSkill.skill}</h2>
          <p className="description">{currentSkill.description}</p>
        </div>

        <div className="button-group">
          <button onClick={handleBack}>BACK</button>
          <button onClick={handleNext}>NEXT</button>
        </div>
      </div>
    </div>
  );
}