import { useMemo, useState } from 'react'
import type { Category, Product } from '../data/siteContent'

const categories: Category[] = ['Todos', 'Panadería', 'Dulce', 'Cafetería']
const money = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 })

function Catalog({ products, phone }: { products: Product[]; phone: string }) {
  const [category, setCategory] = useState<Category>('Todos')
  const [cart, setCart] = useState<Record<number, number>>({})
  const [customerName, setCustomerName] = useState('')
  const [fulfillment, setFulfillment] = useState('Retiro por el local')
  const [notes, setNotes] = useState('')

  const visible = category === 'Todos' ? products : products.filter((product) => product.category === category)
  const selections = products.filter((product) => cart[product.id]).map((product) => ({ ...product, quantity: cart[product.id] }))
  const total = useMemo(() => selections.reduce((sum, item) => sum + item.price * item.quantity, 0), [selections])
  const itemCount = selections.reduce((sum, item) => sum + item.quantity, 0)
  const update = (id: number, change: number) => setCart((current) => ({ ...current, [id]: Math.min(10, Math.max(0, (current[id] ?? 0) + change)) }))
  const clearCart = () => setCart({})
  const message = [
    'Hola Briva, probé el pedido en la demo Miga y quiero una página gastronómica como esta.',
    '',
    customerName.trim() ? `Nombre: ${customerName.trim()}` : 'Nombre: sin completar',
    `Modalidad: ${fulfillment}`,
    '',
    'Pedido de prueba:',
    ...selections.map((item) => `• ${item.quantity} x ${item.name}`),
    '',
    `Total ilustrativo: ${money.format(total)}`,
    notes.trim() ? `Aclaraciones: ${notes.trim()}` : '',
  ].filter(Boolean).join('\n')
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
  const imageX = { left: 'left', center: 'center', right: 'right' } as const

  return (
    <section className="catalog shell" id="catalogo">
      <div className="section-title">
        <p className="eyebrow">Nuestra carta · 12 productos</p>
        <h2>Elegí algo rico.</h2>
        <p>Recorré la carta, armá un pedido de prueba y comprobá cómo la consulta llega ordenada a WhatsApp.</p>
      </div>

      <div className="filters" aria-label="Categorías">
        {categories.map((item) => (
          <button className={category === item ? 'filter filter--active' : 'filter'} type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
        ))}
      </div>

      <div className="catalog__layout">
        <div className="products">
          {visible.map((product) => {
            const quantity = cart[product.id] ?? 0
            return (
              <article className="product" key={product.id}>
                <div className="product__image" role="img" aria-label={product.name} style={{ backgroundImage: `url(${product.image})`, backgroundPosition: `${imageX[product.sheetPosition]} ${product.imageY ?? 'center'}` }}>
                  {product.badge && <span>{product.badge}</span>}
                </div>
                <div className="product__body">
                  <div><small>{product.category}</small><h3>{product.name}</h3><p>{product.description}</p></div>
                  <div className="product__bottom">
                    <strong>{money.format(product.price)}</strong>
                    {quantity === 0 ? <button type="button" onClick={() => update(product.id, 1)}>Agregar +</button> : (
                      <div className="quantity">
                        <button type="button" aria-label={`Quitar ${product.name}`} onClick={() => update(product.id, -1)}>−</button>
                        <span aria-label={`${quantity} unidades`}>{quantity}</span>
                        <button type="button" aria-label={`Agregar ${product.name}`} disabled={quantity >= 10} onClick={() => update(product.id, 1)}>+</button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <aside className="order" id="pedido" aria-live="polite">
          <div className="order__title"><span>Tu pedido</span><strong>{itemCount} {itemCount === 1 ? 'producto' : 'productos'}</strong></div>
          {selections.length === 0 ? <p className="order__empty">Todavía no agregaste nada. Elegí tus favoritos de la carta.</p> : (
            <>
              <div className="order__items">{selections.map((item) => <div key={item.id}><span>{item.quantity} × {item.name}</span><strong>{money.format(item.price * item.quantity)}</strong></div>)}</div>
              <button className="order__clear" type="button" onClick={clearCart}>Vaciar pedido</button>
              <div className="order__fields">
                <label>Tu nombre<input value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Ej. Martina" /></label>
                <label>¿Cómo lo recibirías?<select value={fulfillment} onChange={(event) => setFulfillment(event.target.value)}><option>Retiro por el local</option><option>Consumir en el local</option></select></label>
                <label>Aclaraciones (opcional)<textarea rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Sin azúcar, horario estimado..." /></label>
              </div>
            </>
          )}
          <div className="order__total"><span>Total ilustrativo</span><strong>{money.format(total)}</strong></div>
          {selections.length > 0 ? <a className="button button--red" href={whatsappUrl} target="_blank" rel="noreferrer">Enviar pedido de prueba</a> : <button className="button button--disabled" disabled>Elegí un producto</button>}
          <small>Esta es una demostración. No se realizará ningún pedido ni pago.</small>
        </aside>
      </div>

      {itemCount > 0 && <a className="mobile-order" href="#pedido"><span>Ver pedido · {itemCount}</span><strong>{money.format(total)}</strong></a>}
      <p className="price-note">Catálogo demostrativo. Productos, disponibilidad y precios son ficticios.</p>
    </section>
  )
}

export default Catalog
