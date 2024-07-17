import React, { useState } from 'react';
import '../App.css';

const Modal = ({ product, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!product) return null; // No renderizar el modal si no hay producto seleccionado

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : product.image.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex < product.image.length - 1 ? prevIndex + 1 : 0));
  };

  const currentImage = product.image[currentIndex] || '';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{product.name}</h2>
        <div className="modal-images">
          <button className="modal-arrow prev" onClick={handlePrev}>&lt;</button>
          <img src={currentImage} alt={`${product.name} ${currentIndex + 1}`} />
          <button className="modal-arrow next" onClick={handleNext}>&gt;</button>
        </div>
        <p>{product.description}</p>
        <p>Price: ${product.price}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default Modal;
