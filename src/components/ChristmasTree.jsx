
import React from 'react';
import '../styles/Christmas.css';

function ChristmasTree() {
  return (
    <section className="christmas-tree">
      <h2>🎄 Nuestro Árbol por la Vida 🎄</h2>

      <div className="tree">
        <div className="star">⭐</div>

        <div className="tree-part part-one">
          <span>🔴</span>
          <span>💛</span>
          <span>🔵</span>
        </div>

        <div className="tree-part part-two">
          <span>💛</span>
          <span>🔵</span>
          <span>🔴</span>
        </div>

        <div className="tree-part part-three">
          <span>🔵</span>
          <span>🔴</span>
          <span>💛</span>
        </div>

        <div className="trunk"></div>
      </div>

      <p>
        Que la luz de esta Navidad ilumine
        todos nuestros corazones.
      </p>
    </section>
  );
}

export default ChristmasTree;

