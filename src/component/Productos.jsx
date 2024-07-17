import React from 'react';


function Productos({ zapa, addToCart, title, cards = [], handleCardClick }) {
  return (
    <>
      <section className="container top-products">
        <h1 className="heading-1">{title}</h1>
        <div id="container-products-1">
          {cards && cards.length > 0 && cards.map((item) => (
            <div key={item.id} className="card-product" onClick={() => handleCardClick(item)}>
              <div className="container-img">
                <img src={Array.isArray(item.image) ? item.image[0] : item.image} alt={item.name} />
              </div>
              <div className="content-card-product">
                <h3>{item.name}</h3>
                <p className="price">${item.price} <span></span></p>
              </div>
              <button
                type="button"
                className="add-to-cart"
                onClick={(e) => {e.stopPropagation(); addToCart(item);}}
              >
                Añadir al carrito
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Productos;


