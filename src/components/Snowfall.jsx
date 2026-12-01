
import React from 'react';
import '../styles/Snowfall.css';

function Snowfall() {
  const snowflakes = Array.from({ length: 45 });

  return (
    <div className="snowfall" aria-hidden="true">
      {snowflakes.map((_, index) => (
        <span
          key={index}
          className="snowflake"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${5 + Math.random() * 10}s`,
            animationDelay: `${Math.random() * 10}s`,
            fontSize: `${8 + Math.random() * 15}px`
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}

export default Snowfall;
