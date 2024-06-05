import { useState, useEffect } from 'react'
import './App.css'
import Header from './component/Header';
import Productos from './component/Productos';
import { listProducts } from './data/mock';
import {Soccer} from './data/soccer';
import {Soon} from './data/soon';


function App() {

  const initialCart = () => {
    const localStorageCart = localStorage.getItem('cart')
    return localStorageCart ? JSON.parse(localStorageCart) : []
  }

  const [data] = useState(listProducts)

  const [cart, setCart] = useState(initialCart)
  
  
  useEffect(() => {
   localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  function addToCart (newItem) {
   
    const itemExists = cart.findIndex((item) => item.id === newItem.id )
    if(itemExists >= 0) { // existe en el carrito
      if(cart[itemExists].quantity >= 10) return
      const updateCart = [...cart]
      updateCart[itemExists].quantity++
      setCart(updateCart)
    } else {
     newItem.quantity= 1
      setCart([...cart, newItem])
    }

    
   
  }

  function removeFromCart (id) {
    
    setCart(prevCart => prevCart.filter(zapa => zapa.id !== id))
  
  }
  
  function decreaseQuantity(id){
    const updateCart = cart.map (item => {
      if(item.id === id && item.quantity > 1){
        return {
          ...item,
          quantity: item.quantity -1
        }
      }
      return item
    })
    setCart(updateCart)
  }

  function increaseQuantity(id) {
    const updateCart = cart.map ( item => {
      if(item.id === id && item.quantity < 10) {
        return{
          ...item,
          quantity: item.quantity + 1
        }
      }
      return item
    })
    setCart(updateCart)
  }

  function clearCart() {
    setCart([])
  }


  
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
                <p>Zapatillas</p>
                <span>Ver más</span>
              </div>
              <div className="card-category category-expreso">
                <p>Botines</p>
                <span>Ver más</span>
              </div>
            </div>
          </section>



              <Productos title="titulo principal" cards={listProducts} addToCart={addToCart} />
              
              <Productos title="segundo titulo" cards={Soccer} addToCart={addToCart} />

              <Productos title="tercer titulo" cards={Soon}a addToCart={addToCart} />
             
             
              {data.map((item) => (
  <Productos
    zapa={item.zapa}
    soccer={item.soccer}
    soon={item.soon}
    key={item.id} 
    setCart={setCart}
    addToCart={ addToCart}
   />
))} 


          <section className="gallery">
            <img src="/img/img-5.jpg" alt="Gallery Img1" className="gallery-img-1" />
            <img src="/img/img-6.jpg" alt="Gallery Img2" className="gallery-img-2" />
            <img src="/img/img-7.jpg" alt="Gallery Img3" className="gallery-img-3" />
            <img src="/img/img-8.jpg" alt="Gallery Img4" className="gallery-img-4" />
            <img src="/img/img-9.jpg" alt="Gallery Img5" className="gallery-img-5" />
          </section>






          <section className="container blogs">
            <h1 className="heading-1">Mas vendido</h1>
            <div className="container-blogs">
              <div className="card-blog">
                <div className="container-img">
                  <img src="/img/img-3.jpg" alt="Imagen Blog 1" />
                </div>
                <div className="content-blog">
                  <h3>Lorem, ipsum dolor sit</h3>
                  <span>29 Noviembre 2022</span>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, molestiae! Ratione et, dolore ipsum quaerat iure illum reprehenderit non maxime amet dolor voluptas facilis corporis, consequatur eius est sunt suscipit?</p>
                  <div className="btn-read-more">Leer más</div>
                </div>
              </div>
              <div className="card-blog">
                <div className="container-img">
                  <img src="/img/img-8.jpg" alt="Imagen Blog 2" />
                </div>
                <div className="content-blog">
                  <h3>Lorem, ipsum dolor sit</h3>
                  <span>29 Noviembre 2022</span>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, molestiae! Ratione et, dolore ipsum quaerat iure illum reprehenderit non maxime amet dolor voluptas facilis corporis, consequatur eius est sunt suscipit?</p>
                  <div className="btn-read-more">Leer más</div>
                </div>
              </div>
              <div className="card-blog">
                <div className="container-img">
                  <img src="/img/img-1.jpg" alt="Imagen Blog 3" />
                </div>
                <div className="content-blog">
                  <h3>Lorem, ipsum dolor sit</h3>
                  <span>29 Noviembre 2022</span>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, molestiae! Ratione et, dolore ipsum quaerat iure illum reprehenderit non maxime amet dolor voluptas facilis corporis, consequatur eius est sunt suscipit?</p>
                  <div className="btn-read-more">Leer más</div>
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
                  <li>Dirección: 71 Pennington Lane Vernon Rockville, CT 06066</li>
                  <li>Teléfono: 123-456-7890</li>
                  <li>Fax: 55555300</li>
                  <li>Email: baristas@support.com</li>
                </ul>
                <div className="social-icons">
                  <span className="facebook">
                    <i className="fa-brands fa-facebook-f"></i>
                  </span>
                  <span className="twitter">
                    <i className="fa-brands fa-twitter"></i>
                  </span>
                  <span className="youtube">
                    <i className="fa-brands fa-youtube"></i>
                  </span>
                  <span className="pinterest">
                    <i className="fa-brands fa-pinterest-p"></i>
                  </span>
                  <span className="instagram">
                    <a href="https://www.instagram.com/h1lx.bf/" target="_blank">
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                  </span>
                </div>
              </div>
              <div className="information">
                <p className="title-footer">Información</p>
                <ul>
                  <li><a href="#">Acerca de Nosotros</a></li>
                  <li><a href="#">Información Delivery</a></li>
                  <li><a href="#">Politicas de Privacidad</a></li>
                  <li><a href="#">Términos y condiciones</a></li>
                  <li><a href="#">Contactános</a></li>
                </ul>
              </div>
            </div>
            <div className="copyright">
              <p>Desarrollado por Programación para el mundo &copy; 2022</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

export default App
