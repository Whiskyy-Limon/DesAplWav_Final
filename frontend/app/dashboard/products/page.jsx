"use client"
import { useEffect, useState } from 'react'

function ProductForm({ onSaved, token }){
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState(0)

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ name, description, price })
    })
    if (res.ok){
      const p = await res.json(); onSaved(p);
      setName(''); setDescription(''); setPrice(0);
    } else {
      const err = await res.json(); alert(err.message || 'Error');
    }
  }

  return (
    <form onSubmit={submit} style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '15px', marginBottom: '40px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h3 style={{ marginTop: 0, color: '#1a1a1a', fontSize: '1.5rem' }}>Crear producto</h3>
      <div style={{ marginBottom: '15px' }}>
        <input className="input-elegante" placeholder="Nombre del producto" value={name} onChange={e=>setName(e.target.value)} required />
      </div>
      <div style={{ marginBottom: '15px' }}>
        <input className="input-elegante" placeholder="Descripción" value={description} onChange={e=>setDescription(e.target.value)} />
      </div>
      <div style={{ marginBottom: '20px' }}>
        <input className="input-elegante" type="number" placeholder="Precio" step="0.01" value={price} onChange={e=>setPrice(Number(e.target.value))} required />
      </div>
      <button type="submit" className="boton-elegante">Guardar producto</button>
    </form>
  )
}

export default function ProductsPage(){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const token = (typeof window !== 'undefined') ? localStorage.getItem('token') : null
  const user = (typeof window !== 'undefined') ? JSON.parse(localStorage.getItem('user') || '{}') : {}

  const load = async () => {
    setLoading(true)
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`)
    const data = await res.json()
    setProducts(data)
    setLoading(false)
  }

  useEffect(()=>{ load() }, [])

  const handleSaved = (p) => setProducts(prev => [p, ...prev])

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar este producto?')) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } })
    if (res.ok) setProducts(prev => prev.filter(x => x._id !== id))
    else { const e = await res.json(); alert(e.message || 'Error'); }
  }

  return (
    <div>
      <h2 style={{ color: '#1a1a1a', marginBottom: '30px' }}>Gestión de Productos</h2>

      {token && <ProductForm onSaved={handleSaved} token={token} />}

      <div style={{ backgroundColor: '#fff', borderRadius: '15px', padding: '30px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3 style={{ marginTop: 0, color: '#1a1a1a', fontSize: '1.5rem' }}>Lista de productos</h3>
        {loading ? (
          <p style={{ color: '#999', textAlign: 'center', padding: '40px 0' }}>Cargando...</p>
        ) : products.length === 0 ? (
          <p style={{ color: '#999', textAlign: 'center', padding: '40px 0' }}>No hay productos aún.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {products.map(p => (
              <div key={p._id} style={{ backgroundColor: '#f9f9f9', border: '1px solid #eee', padding: '20px', borderRadius: '10px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#1a1a1a', fontSize: '1.1rem' }}>{p.name}</h4>
                <p style={{ color: '#666', marginBottom: '10px', minHeight: '40px' }}>{p.description}</p>
                <p style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#1a1a1a', margin: '15px 0' }}>${Number(p.price).toFixed(2)}</p>
                {token && user.role === 'admin' && (
                  <button onClick={()=>handleDelete(p._id)} className="boton-elegante" style={{ width: '100%', padding: '10px 15px', fontSize: '0.95rem' }}>Eliminar</button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
