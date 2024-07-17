import { useState, useEffect } from 'react';
import './App.css';
import Header from './component/Header';
import Productos from './component/Productos';
import { listProducts } from './data/mock';
import { Soccer } from './data/soccer';
import { Soon } from './data/soon';
import Modal from './component/Modal';

function App() {
  const initialCart = () => {
    const localStorageCart = localStorage.getItem('cart');
    return localStorageCart ? JSON.parse(localStorageCart) : [];
  };

  const [data] = useState(listProducts);
  const [cart, setCart] = useState(initialCart);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  function addToCart(newItem) {
    const itemExists = cart.findIndex((item) => item.id === newItem.id);
    if (itemExists >= 0) {
      if (cart[itemExists].quantity >= 10) return;
      const updateCart = [...cart];
      updateCart[itemExists].quantity++;
      setCart(updateCart);
    } else {
      newItem.quantity = 1;
      setCart([...cart, newItem]);
    }
  }

  function removeFromCart(id) {
    setCart((prevCart) => prevCart.filter((zapa) => zapa.id !== id));
  }

  function decreaseQuantity(id) {
    const updateCart = cart.map((item) => {
      if (item.id === id && item.quantity > 1) {
        return {
          ...item,
          quantity: item.quantity - 1,
        };
      }
      return item;
    });
    setCart(updateCart);
  }

  function increaseQuantity(id) {
    const updateCart = cart.map((item) => {
      if (item.id === id && item.quantity < 10) {
        return {
          ...item,
          quantity: item.quantity + 1,
        };
      }
      return item;
    });
    setCart(updateCart);
  }

  function clearCart() {
    setCart([]);
  }

  const handleCardClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <>
      <div>
        <Header
          cart={cart}
          removeFromCart={removeFromCart}
          increaseQuantity={increaseQuantity}
          decreaseQuantity={decreaseQuantity}
          clearCart={clearCart}
        />
        <main className="main-content">
          <section className="container container-features">
            <div className="card-feature">
              <i className="fa-solid fa-plane-up"></i>
              <div className="feature-content">
                <span>Envío A TODO EL PAIS!</span>
                <p>Recibi tu producto en menos de una semana por Andreani!</p>
              </div>
            </div>
            <div className="card-feature">
              <i className="fa-solid fa-wallet"></i>
              <div className="feature-content">
                <span>Contrareembolso</span>
                <p>100% garantía de devolución de dinero</p>
              </div>
            </div>  
          </section>

          <section className="container top-categories">
            <h1 className="heading-1">Destacados</h1>
            <div className="container-categories">
              <div className="card-category category-moca">
                <p>Adidas</p>
                <span>Ver más</span>
              </div>
              <div className="card-category category-expreso">
                <p>Nike</p>
                <span>Ver más</span>
              </div>
            </div>
          </section>

          <Productos title="ADIDAS" cards={listProducts} addToCart={addToCart} handleCardClick={handleCardClick} />
          <Productos title="NIKE" cards={Soccer} addToCart={addToCart} handleCardClick={handleCardClick} />
          <Productos title="Proximo ingresos" cards={Soon} addToCart={addToCart} handleCardClick={handleCardClick} />

          <section className="gallery">
            <img src="/img/nike-6.jpg" alt="Gallery Img1" className="gallery-img-1" />
            <img src="/img/img-6.jpg" alt="Gallery Img2" className="gallery-img-2" />
            <img src="/img/nike-4.jpg" alt="Gallery Img3" className="gallery-img-3" />
            <img src="/img/img-8.jpg" alt="Gallery Img4" className="gallery-img-4" />
            <img src="/img/nike-7.jpg" alt="Gallery Img5" className="gallery-img-5" />
          </section>

          <section className="container blogs">
            <h1 className="heading-1">Mas vendido</h1>
            <div className="container-blogs">
              <div className="card-blog">
                <div className="container-img">
                  <img src="/img/img-3.jpg" alt="Imagen Blog 1" />
                </div>
                <div className="content-blog">
                  <h3>Adidas campus brown</h3>
                  <span></span>
                  <p></p>
                </div>
              </div>
              <div className="card-blog">
                <div className="container-img">
                  <img src="/img/img-8.jpg" alt="Imagen Blog 2" />
                </div>
                <div className="content-blog">
                  <h3>bad bunny pink - white</h3>
                  <span></span>
                  <p></p>
                </div>
              </div>
              <div className="card-blog">
                <div className="container-img">
                  <img src="/img/img-1.jpg" alt="Imagen Blog 3" />
                </div>
                <div className="content-blog">
                  <h3>Adidas black</h3>
                  <span></span>
                  <p></p>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer id="footer">
          <div className="container container-footer">
            <div className="menu-footer">
              <div className="contact-info">
                <p className="title-footer">Información de Contacto</p>
                <ul>
                  <li>Direccion: la lonja, Pilar</li>
                  <li>Teléfono:+54 9 11 6592-9565</li>
                  <li>Email: bmsneakerss@gmail.com</li>
                </ul>
                <div className="social-icons">
                  <span className="instagram">
                    <a href="https://www.instagram.com/bm_calzados92/" target="_blank">
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                  </span>
                </div>
              </div>
            </div>
            <div className="copyright">
              <p>BM SNEAKERS &copy; </p>
            </div>
          </div>
        </footer>
      </div>

      {isModalOpen && selectedProduct && (
        <Modal product={selectedProduct} onClose={handleCloseModal} />
      )}
    </>
  );
}

export default App;
