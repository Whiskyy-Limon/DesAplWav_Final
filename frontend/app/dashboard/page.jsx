"use client"
import { useEffect, useState } from 'react'

export default function DashboardHome() {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reports/sales-summary`, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
        const data = await res.json()
        setSummary(data)
      } catch (err) {
        console.error(err)
      }
      setLoading(false)
    }
    if (token) load()
  }, [token])

  if (loading) return <p style={{ textAlign: 'center', color: '#999' }}>Cargando reportes...</p>

  return (
    <div>
      <h1 style={{ color: '#1a1a1a', marginBottom: '30px' }}>Bienvenido al Sistema de Gestión</h1>

      {summary && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
            <p style={{ color: '#999', margin: '0 0 10px 0', fontSize: '0.9rem' }}>Total Ventas</p>
            <h2 style={{ color: '#1a1a1a', margin: 0, fontSize: '2rem' }}>{summary.totalVentas}</h2>
          </div>

          <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
            <p style={{ color: '#999', margin: '0 0 10px 0', fontSize: '0.9rem' }}>Monto Total</p>
            <h2 style={{ color: '#1a1a1a', margin: 0, fontSize: '2rem' }}>${summary.montoTotal}</h2>
          </div>

          {summary.productoMásVendido && (
            <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
              <p style={{ color: '#999', margin: '0 0 10px 0', fontSize: '0.9rem' }}>Producto Más Vendido</p>
              <h3 style={{ color: '#1a1a1a', margin: '0 0 5px 0', fontSize: '1.1rem' }}>{summary.productoMásVendido.nombre}</h3>
              <p style={{ color: '#666', margin: 0, fontSize: '0.95rem' }}>Unidades: {summary.productoMásVendido.cantidad}</p>
            </div>
          )}

          {summary.clienteConMásCompras && (
            <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
              <p style={{ color: '#999', margin: '0 0 10px 0', fontSize: '0.9rem' }}>Cliente Con Más Compras</p>
              <h3 style={{ color: '#1a1a1a', margin: '0 0 5px 0', fontSize: '1.1rem' }}>{summary.clienteConMásCompras.nombre}</h3>
              <p style={{ color: '#666', margin: 0, fontSize: '0.95rem' }}>Compras: {summary.clienteConMásCompras.compras}</p>
            </div>
          )}
        </div>
      )}

      <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
        <h3 style={{ color: '#1a1a1a', marginTop: 0 }}>Información General</h3>
        <p style={{ color: '#666', lineHeight: '1.8' }}>
          Bienvenido al Sistema de Gestión de Inventario y Ventas. Desde aquí puedes:
        </p>
        <ul style={{ color: '#666', lineHeight: '1.8' }}>
          <li>📦 Gestionar productos (crear, editar, eliminar)</li>
          <li>👥 Administrar clientes</li>
          <li>💰 Registrar y ver ventas</li>
          <li>📈 Ver reportes y estadísticas</li>
        </ul>
      </div>
    </div>
  )
}
