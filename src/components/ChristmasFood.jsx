
import React from 'react';

const foods = [
  {
    country: '🇨🇴 Colombia',
    name: 'Buñuelos',
    description: 'Tradición, familia y sabor en cada Navidad.',
    image: '/images/bunuelos.jpg'
  },
  {
    country: '🇨🇴 Colombia',
    name: 'Tamales',
    description: 'Un plato tradicional para compartir en familia.',
    image: '/images/tamales.jpg'
  },
  {
    country: '🇨🇴 Colombia',
    name: 'Natilla',
    description: 'El dulce sabor de nuestras tradiciones.',
    image: '/images/natilla.jpg'
  },
  {
    country: '🇻🇪 Venezuela',
    name: 'Hallacas',
    description: 'El corazón de la Navidad venezolana.',
    image: '/images/hallacas.jpg'
  },
  {
    country: '🇻🇪 Venezuela',
    name: 'Pan de jamón',
    description: 'Un clásico que reúne a toda la familia.',
    image: '/images/pan-jamon.jpg'
  }
];

function ChristmasFood() {
  return (
    <section className="food-section">
      <h2>🍽️ Sabores que unen dos países</h2>

      <p className="food-intro">
        Colombia y Venezuela comparten una Navidad
        llena de amor, tradición y sabor.
      </p>

      <div className="food-grid">
        {foods.map((food, index) => (
          <article className="food-card" key={index}>
            <img
              src={food.image}
              alt={food.name}
              loading="lazy"
            />

            <div className="food-content">
              <span>{food.country}</span>
              <h3>{food.name}</h3>
              <p>{food.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ChristmasFood;
