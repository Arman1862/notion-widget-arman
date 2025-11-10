// src/components/TimeDisplay.jsx
import React, { useState, useEffect } from 'react';

const TimeDisplay = () => {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const timerID = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(timerID);
  }, []);

  const formatDate = (d) => {
    return d.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (d) => {
    return d.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div>
      <p style={{ fontWeight: 'bold' }}>{formatDate(date)}</p>
      <p style={{ fontSize: '2em' }}>{formatTime(date)}</p>
    </div>
  );
};

export default TimeDisplay;