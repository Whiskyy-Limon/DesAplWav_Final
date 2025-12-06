"use client"
import { useEffect, useState } from 'react'

export default function ReportsPage(){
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
      <h2 style={{ color: '#1a1a1a', marginBottom: '30px' }}>Reportes y Estadísticas</h2>

      {summary && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px', marginBottom: '40px' }}>
            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
              <p style={{ color: '#999', margin: '0 0 15px 0', fontSize: '1rem' }}>📊 Total de Ventas</p>
              <h2 style={{ color: '#1a1a1a', margin: 0, fontSize: '2.5rem' }}>{summary.totalVentas}</h2>
              <p style={{ color: '#999', margin: '10px 0 0 0', fontSize: '0.9rem' }}>transacciones registradas</p>
            </div>

            <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
              <p style={{ color: '#999', margin: '0 0 15px 0', fontSize: '1rem' }}>💵 Monto Total</p>
              <h2 style={{ color: '#1a1a1a', margin: 0, fontSize: '2.5rem' }}>${summary.montoTotal}</h2>
              <p style={{ color: '#999', margin: '10px 0 0 0', fontSize: '0.9rem' }}>en ventas</p>
            </div>

            {summary.productoMásVendido && (
              <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
                <p style={{ color: '#999', margin: '0 0 15px 0', fontSize: '1rem' }}>📦 Producto Más Vendido</p>
                <h3 style={{ color: '#1a1a1a', margin: '0 0 10px 0', fontSize: '1.3rem' }}>{summary.productoMásVendido.nombre}</h3>
                <p style={{ color: '#666', margin: 0, fontSize: '1rem' }}>Vendidas: <strong>{summary.productoMásVendido.cantidad}</strong> unidades</p>
              </div>
            )}

            {summary.clienteConMásCompras && (
              <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
                <p style={{ color: '#999', margin: '0 0 15px 0', fontSize: '1rem' }}>👥 Cliente Top</p>
                <h3 style={{ color: '#1a1a1a', margin: '0 0 10px 0', fontSize: '1.3rem' }}>{summary.clienteConMásCompras.nombre}</h3>
                <p style={{ color: '#666', margin: 0, fontSize: '1rem' }}>Compras: <strong>{summary.clienteConMásCompras.compras}</strong></p>
              </div>
            )}
          </div>

          <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#1a1a1a', marginTop: 0 }}>Resumen del Sistema</h3>
            <ul style={{ color: '#666', lineHeight: '2', marginBottom: 0 }}>
              <li>Total de transacciones: <strong>{summary.totalVentas}</strong></li>
              <li>Ingresos totales: <strong>${summary.montoTotal}</strong></li>
              {summary.productoMásVendido && <li>Producto estrella: <strong>{summary.productoMásVendido.nombre}</strong> ({summary.productoMásVendido.cantidad} unidades)</li>}
              {summary.clienteConMásCompras && <li>Cliente más frecuente: <strong>{summary.clienteConMásCompras.nombre}</strong> ({summary.clienteConMásCompras.compras} compras)</li>}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
