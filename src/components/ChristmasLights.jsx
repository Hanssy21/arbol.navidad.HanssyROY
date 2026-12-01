
import React, { useState } from 'react';

const lights = [
  {
    color: 'red',
    emoji: '🔴',
    message: 'No más violencia contra las mujeres. ¡Respeto y amor!'
  },
  {
    color: 'yellow',
    emoji: '🟡',
    message: 'Que la esperanza ilumine todos los hogares.'
  },
  {
    color: 'blue',
    emoji: '🔵',
    message: 'Colombia y Venezuela unidas por la paz.'
  },
  {
    color: 'red',
    emoji: '🔴',
    message: 'No a la pólvora. Celebremos sin quemados.'
  },
  {
    color: 'yellow',
    emoji: '🟡',
    message: 'Protejamos a nuestros niños. No al abuso infantil.'
  },
  {
    color: 'blue',
    emoji: '🔵',
    message: 'No al fracking. Cuidemos nuestra naturaleza.'
  }
];

function ChristmasLights() {
  const [message, setMessage] = useState(
    '✨ Toca una luz y descubre un mensaje por la vida.'
  );

  return (
    <section className="lights-section">
      <h2>✨ Luces de esperanza</h2>

      <div className="lights-container">
        {lights.map((light, index) => (
          <button
            key={index}
            className={`light-button ${light.color}`}
            onClick={() => setMessage(light.message)}
            aria-label={`Descubrir mensaje ${index + 1}`}
          >
            {light.emoji}
          </button>
        ))}
      </div>

      <div className="light-message" aria-live="polite">
        {message}
      </div>
    </section>
  );
}

export default ChristmasLights;
