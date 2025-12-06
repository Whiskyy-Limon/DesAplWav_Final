"use client"
import { useEffect, useState } from 'react'

function ClientForm({ onSaved, token, editingId, initialData }){
  const [name, setName] = useState(initialData?.name || '')
  const [email, setEmail] = useState(initialData?.email || '')
  const [phone, setPhone] = useState(initialData?.phone || '')
  const [address, setAddress] = useState(initialData?.address || '')
  const [error, setError] = useState(null)

  const submit = async (e) => {
    e.preventDefault(); setError(null);
    const method = editingId ? 'PUT' : 'POST'
    const url = editingId ? `${process.env.NEXT_PUBLIC_API_URL}/clients/${editingId}` : `${process.env.NEXT_PUBLIC_API_URL}/clients`
    
    try {
      const res = await fetch(url, {
        method, headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ name, email, phone, address })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Error')
      onSaved(data)
      setName(''); setEmail(''); setPhone(''); setAddress('');
    } catch (err) { setError(err.message) }
  }

  return (
    <form onSubmit={submit} style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '15px', marginBottom: '40px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h3 style={{ marginTop: 0, color: '#1a1a1a', fontSize: '1.5rem' }}>{editingId ? 'Editar cliente' : 'Crear cliente'}</h3>
      {error && <p style={{ color: '#d32f2f', marginBottom: '15px' }}>{error}</p>}
      <div style={{ marginBottom: '15px' }}>
        <input className="input-elegante" placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} required />
      </div>
      <div style={{ marginBottom: '15px' }}>
        <input className="input-elegante" type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
      </div>
      <div style={{ marginBottom: '15px' }}>
        <input className="input-elegante" placeholder="Teléfono" value={phone} onChange={e=>setPhone(e.target.value)} />
      </div>
      <div style={{ marginBottom: '20px' }}>
        <input className="input-elegante" placeholder="Dirección" value={address} onChange={e=>setAddress(e.target.value)} />
      </div>
      <button type="submit" className="boton-elegante">{editingId ? 'Actualizar' : 'Crear'} cliente</button>
    </form>
  )
}

export default function ClientsPage(){
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null

  const load = async () => {
    setLoading(true)
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/clients`)
    const data = await res.json()
    setClients(data)
    setLoading(false)
  }

  useEffect(()=>{ load() }, [])

  const handleSaved = (c) => {
    if (editingId) {
      setClients(prev => prev.map(x => x._id === c._id ? c : x))
      setEditingId(null)
    } else {
      setClients(prev => [c, ...prev])
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar este cliente?')) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/clients/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } })
    if (res.ok) setClients(prev => prev.filter(x => x._id !== id))
    else alert('Error')
  }

  const editingClient = clients.find(c => c._id === editingId)

  return (
    <div>
      <h2 style={{ color: '#1a1a1a', marginBottom: '30px' }}>Gestión de Clientes</h2>

      {token && <ClientForm onSaved={handleSaved} token={token} editingId={editingId} initialData={editingClient} />}

      <div style={{ backgroundColor: '#fff', borderRadius: '15px', padding: '30px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3 style={{ marginTop: 0, color: '#1a1a1a', fontSize: '1.5rem' }}>Lista de clientes</h3>
        {loading ? (
          <p style={{ color: '#999', textAlign: 'center', padding: '40px 0' }}>Cargando...</p>
        ) : clients.length === 0 ? (
          <p style={{ color: '#999', textAlign: 'center', padding: '40px 0' }}>No hay clientes aún.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
                <th style={{ padding: '12px', textAlign: 'left', color: '#1a1a1a', fontWeight: 'bold' }}>Nombre</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#1a1a1a', fontWeight: 'bold' }}>Email</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#1a1a1a', fontWeight: 'bold' }}>Teléfono</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#1a1a1a', fontWeight: 'bold' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {clients.map(c => (
                <tr key={c._id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '12px', color: '#555' }}>{c.name}</td>
                  <td style={{ padding: '12px', color: '#555' }}>{c.email}</td>
                  <td style={{ padding: '12px', color: '#555' }}>{c.phone || '-'}</td>
                  <td style={{ padding: '12px' }}>
                    <button onClick={()=>setEditingId(c._id)} className="boton-elegante" style={{ padding: '6px 12px', fontSize: '0.85rem', marginRight: '8px' }}>Editar</button>
                    <button onClick={()=>handleDelete(c._id)} className="boton-elegante" style={{ padding: '6px 12px', fontSize: '0.85rem', backgroundColor: '#d32f2f', borderColor: '#d32f2f' }}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
