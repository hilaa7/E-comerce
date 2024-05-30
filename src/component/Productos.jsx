

function Productos (p) {

const handleClick = () => {
  console.log('Diste click..')
}

return (
<>



<section className="container top-products">
          <h1 className="heading-1">Mejores Productos</h1>
          <div id="container-products-1">
            <div className="card-product">
              <div className="container-img">
                <img src="/img/img-1.jpg" alt="ADIDAS COPA" />
              </div>
              <div className="content-card-product">
                <h3>NIKE PANDA</h3>
                <p className="price">$56.000 <span>$67000</span></p>
              </div>
                <button type="buttom" className="add-to-cart"
                  onClick={handleClick}
                >Añadir al carrito</button>
            </div>
            <div className="card-product">
              <div className="container-img">
                <img src="/img/img-2.jpg" alt="Imagen" />
              </div>
              <div className="content-card-product">
                <h3>Nike Phantom</h3>
                <p className="price">$43.000 <span>$55000</span></p>
              </div>
              <button className="add-to-cart">Añadir al carrito</button>
            </div>

            <div className="card-product">
              <div className="container-img">
                <img src="/img/img-3.jpg" alt="Imagen" />
              </div>
              <div className="content-card-product">
                <h3>Nike Tiempo</h3>
                <p className="price">$37.000</p>
              </div>
              <button className="add-to-cart">Añadir al carrito</button>
            </div>

            <div className="card-product">
              <div className="container-img">
                <img src="/img/img-4.jpg" alt="Imagen" />
              </div>
              <div className="content-card-product">
                <h3>Nike</h3>
                <p className="price">$50.000</p>
              </div>
              <button className="add-to-cart">Añadir al carrito</button>
            </div>

            <div className="card-product">
              <div className="container-img">
                <img src="/img/img-11.jpg" alt="Imagen" />
              </div>
              <div className="content-card-product">
                <h3>Nike</h3>
                <p className="price">$50.000</p>
              </div>
              <button className="add-to-cart">Añadir al carrito</button>
            </div>
          </div>
        </section>

        <section className="top-products">
          <h1 className="heading-1">Botines</h1>
          <div id="container-products-2">
            <div className="card-product">
              <div className="container-img">
                <img src="/img/b-img-1.jpg" alt="imagen" />
              </div>
              <div className="content-card-product">
                <h3>Botines</h3>
                <p className="price">$79.000</p>
              </div>
              <button className="add-to-cart">Añadir al carrito</button>
            </div>

            <div className="card-product">
              <div className="container-img">
                <img src="./img/2.jpg" alt="imagen" />
              </div>
              <div className="content-card-product">
                <h3>Botines</h3>
                <p className="price">$80.000</p>
              </div>
              <button className="add-to-cart">Añadir al carrito</button>
            </div>

            <div className="card-product">
              <div className="container-img">
                <img src="./img/3.jpg" alt="imagen" />
              </div>
              <div className="content-card-product">
                <h3>Botines</h3>
                <p className="price">$82.000</p>
              </div>
              <button className="add-to-cart">Añadir al carrito</button>
            </div>

            <div className="card-product">
              <div className="container-img">
                <img src="./img/4.jpg" alt="imagen" />
              </div>
              <div className="content-card-product">
                <h3>Botines</h3>
                <p className="price">$75.500</p>
              </div>
              <button className="add-to-cart">Añadir al carrito</button>
            </div>
            <div className="card-product">
              <div className="container-img">
                <img src="./img/5.jpg" alt="imagen" />
              </div>
              <div className="content-card-product">
                <h3>Botines</h3>
                <p className="price">$88.000</p>
              </div>
              <button className="add-to-cart">Añadir al carrito</button>
            </div>

            <div className="card-product">
              <div className="container-img">
                <img src="./img/6.jpg" alt="imagen" />
              </div>
              <div className="content-card-product">
                <h3>Botines</h3>
                <p className="price">$90.000</p>
              </div>
              <button className="add-to-cart">Añadir al carrito</button>
            </div>
            <div className="card-product">
              <div className="container-img">
                <img src="./img/7.jpg" alt="imagen" />
              </div>
              <div className="content-card-product">
                <h3>Botines</h3>
                <p className="price">$87.000</p>
              </div>
              <button className="add-to-cart">Añadir al carrito</button>
            </div>
          </div>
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



</>



)

}

export default Productos