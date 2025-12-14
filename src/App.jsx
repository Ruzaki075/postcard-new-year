import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import './App.css';

function App() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const confettiIntervalRef = useRef(null);

  useEffect(() => {
    confettiIntervalRef.current = setInterval(() => {
      launchRandomConfetti();
    }, 6000); 
        
    return () => {
      if (confettiIntervalRef.current) {
        clearInterval(confettiIntervalRef.current);
      }
    };
  }, []);

  const launchRandomConfetti = () => {
    const types = [
      () => confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#2ecc71', '#27ae60', '#229954'],
        scalar: 0.8
      }),
      
      () => confetti({
        particleCount: 90,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#f1c40f', '#f39c12'],
        scalar: 0.7
      }),
      
      () => confetti({
        particleCount: 100,
        spread: 180,
        origin: { y: -0.1 },
        colors: ['#ffffff'],
        gravity: 0.8,
        scalar: 0.5
      }),
      
      () => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#3498db'],
          scalar: 0.6
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#9b59b6'],
          scalar: 0.6
        });
      }
    ];
    
    const randomType = types[Math.floor(Math.random() * types.length)];
    randomType();
  };

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const targetYear = 2026;
      const newYear = new Date(targetYear, 0, 1, 0, 0, 0);
      const diff = newYear - now;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    
    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }) => (
    <div className="time-unit">
      <div className="time-value">{value.toString().padStart(2, '0')}</div>
      <div className="time-label">{label}</div>
    </div>
  );

  return (
    <div className="app">
      <div className="container">
        <h1 className="main-title">
          С наступающим
          <span className="year">2026</span>
          годом!
        </h1>
        
        <div className="countdown-section">
          <p className="countdown-text">До Нового 2026 года осталось:</p>
          
          <div className="countdown">
            <TimeUnit value={timeLeft.days} label="дней" />
            <div className="colon">:</div>
            <TimeUnit value={timeLeft.hours} label="часов" />
            <div className="colon">:</div>
            <TimeUnit value={timeLeft.minutes} label="минут" />
            <div className="colon">:</div>
            <TimeUnit value={timeLeft.seconds} label="секунд" />
          </div>
        </div>
      </div>
      <div className="snowflakes">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="snowflake">❄</div>
        ))}
      </div>
    </div>
  );
}

export default App;