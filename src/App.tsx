import React, { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [count, setCount] = useState(0);
  const [timerStarted, setTimerStarted] = useState(false);
  const [timerEnded, setTimerEnded] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    let interval = null;

    if (timerStarted && !timerEnded) {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
        setCount((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerStarted, timerEnded]);

  const handleStartTimer = () => {
    setTimerStarted(true);
    setTimerEnded(false);
    setElapsedTime(0);
    setCount(0);
  };

  const handleEndTimer = () => {
    setTimerStarted(false);
    setTimerEnded(true);
  };

  const handleReset = () => {
    setTimerStarted(false);
    setTimerEnded(false);
    setElapsedTime(0);
    setCount(0);
  };

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(
      2,
      '0'
    )}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="container">
      <h1>React Counter Timer</h1>

      <div className="counter-display">
        <h2>Counter: {count}</h2>
        <p>Elapsed Time: {formatTime(elapsedTime)}</p>
      </div>

      <div className="status">
        {timerStarted && !timerEnded && (
          <span className="status-active">⏱️ Timer Running...</span>
        )}
        {timerEnded && <span className="status-ended">⏹️ Timer Ended</span>}
        {!timerStarted && !timerEnded && (
          <span className="status-idle">⏸️ Timer Idle</span>
        )}
      </div>

      <div className="button-group">
        <button
          onClick={handleStartTimer}
          disabled={timerStarted}
          className="btn btn-start"
        >
          Start Timer
        </button>

        <button
          onClick={handleEndTimer}
          disabled={!timerStarted || timerEnded}
          className="btn btn-end"
        >
          End Timer
        </button>

        <button onClick={handleReset} className="btn btn-reset">
          Reset
        </button>
      </div>
    </div>
  );
}
