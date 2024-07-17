
import imageOne from '../../public/img/img-1.jpg';
import imageTwo from '../../public/img/img-2.jpg';
import imageThree from '../../public/img/img-3.jpg';
import imageFour from '../../public/img/img-4.jpg';
import imageFive from '../../public/img/img-5.jpg';
import imageSix from '../../public/img/img-6.jpg';
import imageSeven from '../../public/img/img-7.jpg';
import imageEigth from '../../public/img/img-12.jpg';

// IMAGENES ADICIONALES PARA CADA PRODUCTO
import imageOne_1 from '../../public/img/img-2.jpg';
import imageOne_2 from '../../public/img/img-3.jpg';
import imageOne_3 from '../../public/img/img-7.jpg';


///////////////////////
import imageTwo_1 from '../../public/img/img-3.jpg' 
import imageTwo_2 from '../../public/img/img-4.jpg' 

export const listProducts = [
  {
    id: 1,
    name: 'Adidas campus Black',
    image: [imageOne, imageOne_1, imageOne_2, imageOne_3], // Array de imágenes
    description: 'campus black',
    price: 55000,
  },
  {
    id: 2,
    name: 'Adidas campus Beige',
    image: [imageTwo, imageTwo_1, imageTwo_2], // Ahora es un array con una sola imagen
    description: 'campus beige',
    price: 55000,
  },
  {
    id: 3,
    name: 'Adidas campus Brown',
    image: [imageThree], // Ahora es un array con una sola imagen
    description: 'campus brown',
    price: 55000,
  },
  {
    id: 4,
    name: 'Adidas campus dark blue',
    image: [imageFour], // Ahora es un array con una sola imagen
    description: 'campus dark blue',
    price: 55000,
  },
  {
    id: 5,
    name: 'Adidas campus carbon black',
    image: [imageFive], // Ahora es un array con una sola imagen
    description: 'campus carbon black',
    price: 55000,
  },
  {
    id: 6,
    name: 'Adidas campus pink',
    image: [imageSix], // Ahora es un array con una sola imagen
    description: 'campus pink',
    price: 55000,
  },
  {
    id: 7,
    name: 'Bad bunny gray',
    image: [imageSeven], // Ahora es un array con una sola imagen
    description: 'bad bunny gray',
    price: 55000,
  },
  {
    id: 8,
    name: 'Adidas Forum',
    image: [imageEigth], // Ahora es un array con una sola imagen
    description: 'Adidas Forum',
    price: 55000,
  },
];
