
import React, { useState } from 'react';

function Wishes() {
  const [name, setName] = useState('');
  const [wish, setWish] = useState('');
  const [wishes, setWishes] = useState([
    {
      name: 'Colombia y Venezuela',
      message: 'Que nunca nos falten la paz, el amor y la unión. ❤️'
    },
    {
      name: 'Por la infancia',
      message: 'Un mundo donde todos los niños crezcan protegidos. 🧸'
    }
  ]);

  const addWish = (event) => {
    event.preventDefault();

    if (!name.trim() || !wish.trim()) {
      return;
    }

    setWishes([
      ...wishes,
      {
        name: name.trim(),
        message: wish.trim()
      }
    ]);

    setName('');
    setWish('');
  };

  return (
    <section className="wishes-section">
      <h2>🎁 Muro de deseos 2027</h2>

      <p>
        Escribe un deseo para Colombia, Venezuela
        y el mundo.
      </p>

      <form onSubmit={addWish} className="wish-form">
        <input
          type="text"
          placeholder="Tu nombre o apodo"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={35}
          required
        />

        <textarea
          placeholder="Escribe tu deseo para 2027..."
          value={wish}
          onChange={(event) => setWish(event.target.value)}
          maxLength={250}
          required
        />

        <button type="submit">
          ✨ Agregar mi deseo
        </button>
      </form>

      <div className="wishes-list">
        {wishes.map((item, index) => (
          <article className="wish-card" key={index}>
            <span>⭐</span>
            <h3>{item.name}</h3>
            <p>{item.message}</p>
          </article>
        ))}
      </div>

      <p className="wish-footer">
        Que todos nuestros deseos se conviertan
        en esperanza y acciones por la vida. ❤️
      </p>
    </section>
  );
}

export default Wishes;
