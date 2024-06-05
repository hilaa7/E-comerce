function Productos ({zapa,  addToCart , title,cards=[]} ) {

 
const { name, image, descrption} = cards

return (
<>

<section className="container top-products">
          <h1 className="heading-1">{title}</h1>
          <div id="container-products-1" >
           

            {cards && cards?.length > 0 && cards.map((item) => (
     <div className="card-product">
         
  <div className="container-img">
                <img src={`../../../../public/img/${item.image}`} alt="ADIDAS COPA" />
              </div>

          
              <div className="content-card-product">
                <h3>{item.name}</h3>
            <p className="price">${item.price} <span>$67000</span></p>  
              </div>
                <button type="buttom" className="add-to-cart"
                  onClick={ () =>    addToCart(item)}
                >Añadir al carrito</button>

    </div>
))}



      
           </div>
        </section>

</>

)

}


export default Productos


