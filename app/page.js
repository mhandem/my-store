
'use client'
import { useEffect, useState } from 'react'

export default function Home() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(setProducts)
  }, [])

  async function checkout(product) {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      body: JSON.stringify(product)
    })
    const { url } = await res.json()
    window.location.href = url
  }

  return (
    <main style={{ padding: 40 }}>
      <h1>My Store</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 20 }}>
        {products.map(p => (
          <div key={p.id} style={{ border: '1px solid #ddd', padding: 20 }}>
            <img src={p.image} style={{ width: '100%' }} />
            <h3>{p.title}</h3>
            <p>${p.price}</p>
            <button onClick={() => checkout(p)}>Buy</button>
          </div>
        ))}
      </div>
    </main>
  )
}
