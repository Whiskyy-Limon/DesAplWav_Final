"use client"
import { useEffect, useState } from 'react'

function SaleForm({ onSaved, token }){
  const [clients, setClients] = useState([])
  const [products, setProducts] = useState([])
  const [clientId, setClientId] = useState('')
  const [selectedProducts, setSelectedProducts] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [cRes, pRes] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/clients`),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`)
        ])
        const cData = await cRes.json()
        const pData = await pRes.json()
        setClients(cData)
        setProducts(pData)
      } catch (err) {
        console.error('Error cargando datos:', err)
      }
    }
    loadData()
  }, [])

  const addProduct = () => {
    if (selectedProducts.length < products.length) {
      setSelectedProducts([...selectedProducts, { productId: '', quantity: 1, price: 0 }])
    }
  }

  const updateProduct = (idx, field, val) => {
    const updated = [...selectedProducts]
    if (field === 'productId') {
      const p = products.find(x => x._id === val)
      updated[idx] = { productId: val, quantity: 1, price: p?.price || 0 }
    } else {
      updated[idx][field] = field === 'quantity' ? Number(val) : Number(val)
    }
    setSelectedProducts(updated)
  }

  const removeProduct = (idx) => {
    setSelectedProducts(selectedProducts.filter((_, i) => i !== idx))
  }

  const submit = async (e) => {
    e.preventDefault(); setError(null);
    if (!clientId || selectedProducts.length === 0) {
      setError('Selecciona cliente y al menos un producto')
      return
    }
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/sales`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ clientId, products: selectedProducts })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Error')
      onSaved(data)
      setClientId('')
      setSelectedProducts([])
    } catch (err) { setError(err.message) }
  }

  return (
    <form onSubmit={submit} style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '15px', marginBottom: '40px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h3 style={{ marginTop: 0, color: '#1a1a1a', fontSize: '1.5rem' }}>Registrar venta</h3>
      {error && <p style={{ color: '#d32f2f', marginBottom: '15px' }}>{error}</p>}
      
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', color: '#555', fontWeight: '600' }}>Cliente</label>
        <select className="input-elegante" value={clientId} onChange={e=>setClientId(e.target.value)} required style={{ padding: '12px 15px' }}>
          <option value="">Selecciona un cliente</option>
          {clients.map(c => <option key={c._id} value={c._id}>{c.name} ({c.email})</option>)}
        </select>
      </div>

      <h4 style={{ color: '#1a1a1a', marginTop: '20px', marginBottom: '15px' }}>Productos</h4>
      {selectedProducts.map((sp, idx) => (
        <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto', gap: '10px', marginBottom: '15px', alignItems: 'end' }}>
          <select className="input-elegante" value={sp.productId} onChange={e=>updateProduct(idx, 'productId', e.target.value)} required style={{ padding: '10px' }}>
            <option value="">Producto</option>
            {products.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
          </select>
          <input className="input-elegante" type="number" min="1" value={sp.quantity} onChange={e=>updateProduct(idx, 'quantity', e.target.value)} style={{ padding: '10px' }} />
          <input className="input-elegante" type="number" step="0.01" value={sp.price} onChange={e=>updateProduct(idx, 'price', e.target.value)} style={{ padding: '10px' }} />
          <p style={{ margin: 0, color: '#1a1a1a', fontWeight: 'bold' }}>${(sp.quantity * sp.price).toFixed(2)}</p>
          <button type="button" onClick={()=>removeProduct(idx)} className="boton-elegante" style={{ padding: '8px 12px', fontSize: '0.9rem' }}>✕</button>
        </div>
      ))}
      
      <button type="button" onClick={addProduct} className="boton-elegante" style={{ marginBottom: '20px' }}>+ Agregar producto</button>
      
      <button type="submit" className="boton-elegante">Registrar venta</button>
    </form>
  )
}

export default function SalesPage(){
  const [sales, setSales] = useState([])
  const [loading, setLoading] = useState(true)
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null

  const load = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/sales`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      const data = await res.json()
      setSales(data)
    } catch (err) {
      console.error('Error cargando ventas:', err)
    }
    setLoading(false)
  }

  useEffect(() => {
    if (token) load()
  }, [token])

  const handleSaved = (s) => setSales([s, ...sales])

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar esta venta?')) return;
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/sales/${id}`, {
        method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` }
      })
      if (res.ok) setSales(sales.filter(x => x._id !== id))
      else alert('Error al eliminar')
    } catch (err) {
      console.error('Error:', err)
      alert('Error al eliminar')
    }
  }

  return (
    <div>
      <h2 style={{ color: '#1a1a1a', marginBottom: '30px' }}>Gestión de Ventas</h2>

      {token && <SaleForm onSaved={handleSaved} token={token} />}

      <div style={{ backgroundColor: '#fff', borderRadius: '15px', padding: '30px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3 style={{ marginTop: 0, color: '#1a1a1a', fontSize: '1.5rem' }}>Historial de ventas</h3>
        {loading ? (
          <p style={{ color: '#999', textAlign: 'center', padding: '40px 0' }}>Cargando...</p>
        ) : sales.length === 0 ? (
          <p style={{ color: '#999', textAlign: 'center', padding: '40px 0' }}>No hay ventas aún.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
                  <th style={{ padding: '12px', textAlign: 'left', color: '#1a1a1a', fontWeight: 'bold' }}>Fecha</th>
                  <th style={{ padding: '12px', textAlign: 'left', color: '#1a1a1a', fontWeight: 'bold' }}>Cliente</th>
                  <th style={{ padding: '12px', textAlign: 'left', color: '#1a1a1a', fontWeight: 'bold' }}>Total</th>
                  <th style={{ padding: '12px', textAlign: 'left', color: '#1a1a1a', fontWeight: 'bold' }}>Productos</th>
                  <th style={{ padding: '12px', textAlign: 'left', color: '#1a1a1a', fontWeight: 'bold' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {sales.map(s => (
                  <tr key={s._id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px', color: '#555' }}>{new Date(s.date).toLocaleDateString()}</td>
                    <td style={{ padding: '12px', color: '#555' }}>{s.clientId.name}</td>
                    <td style={{ padding: '12px', color: '#1a1a1a', fontWeight: 'bold' }}>${s.total.toFixed(2)}</td>
                    <td style={{ padding: '12px', color: '#555' }}>{s.products.length} item(s)</td>
                    <td style={{ padding: '12px' }}>
                      <button onClick={()=>handleDelete(s._id)} className="boton-elegante" style={{ padding: '6px 12px', fontSize: '0.85rem', backgroundColor: '#d32f2f', borderColor: '#d32f2f' }}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
