import mongoose from "mongoose";

const productoSchema = new 
mongoose.Schema({ 
    nombre: {type: String, required: 
        true},
        precio: {type: Number, required: 
            
      true  },
      stock: {type: Number, default: 0 },
      descripcion: String,
      Imagen: String,
      categoria: String,

} );

export default mongoose.model("Productos", productoSchema);