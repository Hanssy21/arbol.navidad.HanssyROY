
import React, { useState } from 'react';

const campaigns = [
  {
    icon: '❤️',
    title: 'No a la violencia contra las mujeres',
    message: 'Las mujeres merecen vivir libres, seguras y sin miedo. El amor nunca debe doler.'
  },
  {
    icon: '🧸',
    title: 'No al abuso infantil',
    message: 'La infancia merece protección, respeto, amor y oportunidades para crecer feliz.'
  },
  {
    icon: '🎆',
    title: 'No a la pólvora',
    message: 'Celebremos sin pólvora. Evitemos quemaduras y protejamos a las personas y animales.'
  },
  {
    icon: '🌎',
    title: 'No al fracking',
    message: 'Defendamos el agua, la naturaleza y el futuro de las próximas generaciones.'
  },
  {
    icon: '🕊️',
    title: 'Sí a la paz',
    message: 'Que Colombia y Venezuela sean territorios de unión, respeto y esperanza.'
  }
];

function Messages() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="messages-section">
      <h2>❤️ ESTA NAVIDAD ELEGIMOS LA VIDA</h2>

      <p className="messages-intro">
        Que nuestras luces iluminen las causas que
        merecen ser defendidas.
      </p>

      <div className="campaign-grid">
        {campaigns.map((campaign, index) => (
          <article className="campaign-card" key={index}>
            <span className="campaign-icon">
              {campaign.icon}
            </span>

            <h3>{campaign.title}</h3>

            <button onClick={() => setSelected(
              selected === index ? null : index
            )}>
              {selected === index ? 'Cerrar mensaje' : 'Descubrir mensaje'}
            </button>

            {selected === index && (
              <p className="campaign-message">
                {campaign.message}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Messages;
