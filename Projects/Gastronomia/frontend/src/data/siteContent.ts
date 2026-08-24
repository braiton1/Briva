import heroImage from '../assets/miga-hero-web.jpg'
import products01 from '../assets/catalog-v2/miga-products-01.jpg'
import products02 from '../assets/catalog-v2/miga-products-02.jpg'
import products03 from '../assets/catalog-v2/miga-products-03.jpg'
import products04 from '../assets/catalog-v2/miga-products-04.jpg'

export type Category = 'Todos' | 'Panadería' | 'Dulce' | 'Cafetería'
export type Product = {
  id: number
  name: string
  category: Exclude<Category, 'Todos'>
  description: string
  price: number
  image: string
  sheetPosition: 'left' | 'center' | 'right'
  imageY?: string
  badge?: string
}

export const content = {
  brand: 'Miga',
  phone: '5492604559068',
  heroImage,
  products: [
    { id: 1, name: 'Medialuna de manteca', category: 'Panadería', description: 'Hojaldrada, brillante y recién salida del horno.', price: 2500, image: products01, sheetPosition: 'left', imageY: '66%', badge: 'La favorita' },
    { id: 2, name: 'Pan de campo', category: 'Panadería', description: 'Masa madre, fermentación lenta y corteza crocante.', price: 8500, image: products01, sheetPosition: 'center', imageY: '62%' },
    { id: 3, name: 'Torta de chocolate', category: 'Dulce', description: 'Porción húmeda con ganache casera.', price: 7500, image: products01, sheetPosition: 'right', imageY: '64%', badge: 'Nuevo' },
    { id: 4, name: 'Café con leche', category: 'Cafetería', description: 'Espresso doble y leche texturizada.', price: 4800, image: products02, sheetPosition: 'left', imageY: '62%' },
    { id: 5, name: 'Focaccia de estación', category: 'Panadería', description: 'Masa aireada, vegetales asados y oliva mendocino.', price: 9500, image: products02, sheetPosition: 'center', imageY: '62%' },
    { id: 6, name: 'Merienda Miga', category: 'Cafetería', description: 'Café con leche, dos medialunas y jugo de naranja.', price: 13500, image: products02, sheetPosition: 'right', imageY: '66%', badge: 'Combo' },
    { id: 7, name: 'Roll de canela', category: 'Dulce', description: 'Masa tierna, canela y glaseado suave de limón.', price: 4200, image: products03, sheetPosition: 'left', imageY: '70%' },
    { id: 8, name: 'Baguette rústica', category: 'Panadería', description: 'Corteza fina, miga aireada y fermentación lenta.', price: 5200, image: products03, sheetPosition: 'center', imageY: '62%' },
    { id: 9, name: 'Cheesecake de frutos rojos', category: 'Dulce', description: 'Porción cremosa con salsa casera de estación.', price: 8200, image: products03, sheetPosition: 'right', imageY: '76%' },
    { id: 10, name: 'Flat white', category: 'Cafetería', description: 'Espresso doble con leche sedosa y sabor intenso.', price: 4300, image: products04, sheetPosition: 'left', imageY: '62%' },
    { id: 11, name: 'Sándwich de focaccia', category: 'Panadería', description: 'Focaccia, vegetales grillados, queso y hojas frescas.', price: 11000, image: products04, sheetPosition: 'center', imageY: '64%', badge: 'Almuerzo' },
    { id: 12, name: 'Cookie de chocolate', category: 'Dulce', description: 'Grande, crocante por fuera y húmeda por dentro.', price: 3500, image: products04, sheetPosition: 'right', imageY: '68%' },
  ] satisfies Product[],
}
