import { useMemo } from 'react'

function Header({cart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart} ){

  //State derivado
  const isEmpty = useMemo ( () => createImageBitmap.length === 0, [cart])
  const cartTotal = useMemo ( () => cart.reduce((total, item) => total + (item.quantity * item.price), 0), [cart] )


  const sendWhatsAppMessage = () => {
    let message = "Mi carrito:\n";
    cart.forEach(item => {
        message += `\nNombre: ${item.name}\nPrecio: $${item.price}\nCantidad: ${item.quantity}\n`;
    });
    message += `\nTotal a pagar: $${cartTotal}\n`;

    const encodedMessage = encodeURIComponent(message);
    const phoneNumber='541157516730'
    const whatsappURL = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');

    console.log(whatsappURL);
   
};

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
                            <img src="/img/carrito.png" id="img-carrito"/>
                            <div id="carrito">
                                    <>
                                    <table id="lista-carrito" class="u-full-width">
                                        <thead>

                                         
                                          
                                          
                                          <tr>
                                                <th>Imagen</th>
                                                <th>nombre</th>
                                                <th>Precio</th>
                                                <th>Cantidad</th>
                                                
                                            </tr>

                                        </thead>
                                              <tbody>

                                     {console.info(cart)}
                                          {console.log(cart.cart)},
                                        {cart && cart.length > 0 && cart.map(zapa => (
                                          
                                          
                                          <tr key={zapa.id}>
                                          <td>
                                          <img className="img-fluid" src={`../../../../public/img/${zapa.image}`}  alt="imagen zapa" />
                                            {console.log('data image;', zapa.image)}

                                          
                                          
                                          </td>
                                          <td>{zapa.name}</td>
                                          <td className="fw-bold">
                                              ${zapa.price}
                                          </td>
                                          <td className="flex align-items-start gap-4">
                                              <button
                                                  type="button"
                                                  className="btn btn-dark"
                                                  onClick={() => decreaseQuantity(zapa.id)}
                                              >
                                                  -
                                              </button>
                                              {zapa.quantity}
                                              <button
                                                  type="button"
                                                  className="btn btn-dark"
                                                  onClick={() => increaseQuantity (zapa.id)}
                                              >
                                                  +
                                              </button>
                                          </td>
                                          <td>
                                              <button
                                                  className="btn btn-danger"
                                                  type="button"
                                                  onClick={() =>  removeFromCart (zapa.id)}
                                              >
                                                  X
                                              </button>
                                          </td>
                                      </tr>
                                          
                                        ))}
                                          
                                        </tbody>
                                 </table>
                     
                                 <p className="text-end">Total pagar: <span className="fw-bold">${cartTotal }</span></p>
</>


                                    <a href="#" id="vaciar-carrito" class="button u-full-width"
                                     onClick={clearCart}
                                    >Vaciar Carrito</a>
                                       <a href="#" id="enviar-whatsapp" className="button u-full-width" onClick={sendWhatsAppMessage}>Enviar por WhatsApp</a>

                                    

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