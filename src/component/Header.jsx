function Header() {

  //State derivado
  const isEmpty = () => createImageBitmap.length === 0
  const cartTotal = () => cartTotal.cart.reduce((total, iten) => total + (item.quantity), 0)

return (

    <>
    
    <header>
    <div className="container-hero">
      <div className="container hero">
        <div className="container-logo">
          <h1 className="logo"><a href="/">BMSNEAKERS</a></h1>
        </div>
        <div className="container-user"></div>
      </div>
    </div>

   <div className="carrito">
        <div className="container">
        <div className="row">
        
            <div className="two columns u-pull-right">
                <ul>
                    <li className="submenu">
                            <img src="../public/img/carrito.png" id="img-carrito"/>
                            <div id="carrito">
                                    
                                    <table id="lista-carrito" class="u-full-width">
                                        <thead>
                                            <tr>
                                                <th>Imagen</th>
                                                <th>Nombre</th>
                                                <th>Precio</th>
                                                <th>Cantidad</th>
                                                <th></th>
                                            </tr>
                                        </thead>
                                        <tbody>

                    

                                        </tbody>
                                    </table>

                                    <a href="#" id="vaciar-carrito" class="button u-full-width">Vaciar Carrito</a>
                            </div>
                    </li>
                </ul>
            </div>
        </div> 
    </div>
   </div>

    <div className="container-navbar">
      <nav className="navbar container">
        <ul className="menu">
          <li><a href="#">Inicio</a></li>
          <li><a href="#container-products">PRODUCTOS</a></li>
          <li><a href="#footer">CONTACTO</a></li>
          <li><a href="#">QUIENES SOMOS</a></li>
          <li><a href="./cmcp.html">COMO COMPRAR</a></li>
        </ul>
      </nav>
    </div>
  </header>

  
  
  <section className="banner">
        <div className="content-banner">
          <h2>DISPONIBLES</h2>
          <a href="#">Comprar ahora</a>
        </div>
      </section>

    </>
)

}

export default Header