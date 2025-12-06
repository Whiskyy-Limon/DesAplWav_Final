"use client"
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function DashboardLayout({ children }) {
  const [user, setUser] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) router.push('/login')
    const u = localStorage.getItem('user')
    if (u) setUser(JSON.parse(u))
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/')
  }

  if (!user) return <p style={{ padding: '20px', textAlign: 'center' }}>Cargando...</p>

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Sidebar */}
      <aside style={{ width: '250px', backgroundColor: '#1a1a1a', color: '#fff', padding: '20px', boxShadow: '2px 0 6px rgba(0,0,0,0.1)' }}>
        <h2 style={{ margin: '0 0 30px 0', fontSize: '1.5rem', borderBottom: '2px solid #444', paddingBottom: '15px' }}>
          Dashboard
        </h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Link href="/dashboard" style={{ padding: '12px 15px', borderRadius: '8px', backgroundColor: '#333', color: '#fff', textDecoration: 'none', transition: 'all 0.3s' }}>
            📊 Inicio
          </Link>
          <Link href="/dashboard/products" style={{ padding: '12px 15px', borderRadius: '8px', backgroundColor: '#333', color: '#fff', textDecoration: 'none', transition: 'all 0.3s' }}>
            📦 Productos
          </Link>
          <Link href="/dashboard/clients" style={{ padding: '12px 15px', borderRadius: '8px', backgroundColor: '#333', color: '#fff', textDecoration: 'none', transition: 'all 0.3s' }}>
            👥 Clientes
          </Link>
          <Link href="/dashboard/sales" style={{ padding: '12px 15px', borderRadius: '8px', backgroundColor: '#333', color: '#fff', textDecoration: 'none', transition: 'all 0.3s' }}>
            💰 Ventas
          </Link>
          <Link href="/dashboard/reports" style={{ padding: '12px 15px', borderRadius: '8px', backgroundColor: '#333', color: '#fff', textDecoration: 'none', transition: 'all 0.3s' }}>
            📈 Reportes
          </Link>
        </nav>
        <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #444' }}>
          <p style={{ marginBottom: '10px', fontSize: '0.9rem', color: '#aaa' }}>
            <strong>{user.name}</strong>
          </p>
          <p style={{ marginBottom: '15px', fontSize: '0.85rem', color: '#888' }}>
            {user.role === 'admin' ? '🔒 Administrador' : '👤 Usuario'}
          </p>
          <button onClick={handleLogout} className="boton-elegante" style={{ width: '100%', padding: '10px 15px', fontSize: '0.9rem' }}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '40px' }}>
        {children}
      </main>
    </div>
  )
}
