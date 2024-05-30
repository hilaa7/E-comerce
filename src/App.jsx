import { useState } from 'react'
import './App.css'
import Header from './component/Header';
import Productos from './component/Productos';
import { listProducts } from './data/mock';


function App() {

  const [data, setData] = useState(listProducts)

  return (
    <>
      <div>

        <Header />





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


          {data.map(() => (


            <Productos />

          )

          )}



          <section className="gallery">
            <img src="/img/img-5.jpg" alt="Gallery Img1" className="gallery-img-1" />
            <img src="/img/img-6.jpg" alt="Gallery Img2" className="gallery-img-2" />
            <img src="/img/img-7.jpg" alt="Gallery Img3" className="gallery-img-3" />
            <img src="/img/img-8.jpg" alt="Gallery Img4" className="gallery-img-4" />
            <img src="/img/img-9.jpg" alt="Gallery Img5" className="gallery-img-5" />
          </section>




          <section className="container specials">
            <h1 className="heading-1">Proximos Ingresos</h1>
            <div id="container-products-3">
              <div className="card-product">
                <div className="container-img">
                  <img src="/img/img-1.jpg" alt="Imagen" />
                </div>
                <div className="content-card-product">
                  <h3>Adidas Predator</h3>
                  <p className="price">$46.000 <span></span></p>
                </div>
                <button className="add-to-cart">Añadir al carrito</button>
              </div>

              <div className="card-product">
                <div className="container-img">
                  <img src="/img/img-4.jpg" alt="Cafe incafe-ingles.jpg" />
                </div>
                <div className="content-card-product">
                  <h3>Adidas Predator</h3>
                  <p className="price">$46.000 <span></span></p>
                </div>
                <button className="add-to-cart">Añadir al carrito</button>
              </div>

              <div className="card-product">
                <div className="container-img">
                  <img src="/img/img-7.jpg" alt="Imagen" />
                </div>
                <div className="content-card-product">
                  <h3>Pumas</h3>
                  <p className="price">$35.000 <span></span></p>
                </div>
                <button className="add-to-cart">Añadir al carrito</button>
              </div>

              <div className="card-product">
                <div className="container-img">
                  <img src="/img/img-5.jpg" alt="Imagen" />
                </div>
                <div className="content-card-product">
                  <h3>Puma</h3>
                  <p className="price">$38.000</p>
                </div>
                <button className="add-to-cart">Añadir al carrito</button>
              </div>
            </div>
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
