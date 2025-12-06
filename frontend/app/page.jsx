"use client"
import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
      <div style={{ maxWidth: '700px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '20px', color: '#1a1a1a', fontWeight: 'bold' }}>
          Next.js + Express
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '50px', lineHeight: '1.8' }}>
          Proyecto fullstack con autenticación JWT, gestión de productos y roles de usuario. 
          Explora el sistema registrándote o accediendo con credenciales de prueba.
        </p>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '60px' }}>
          <Link href="/login" className="boton-elegante">
            Login
          </Link>
          <Link href="/register" className="boton-elegante">
            Register
          </Link>
        </div>
        <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <h3 style={{ marginTop: 0, color: '#1a1a1a', fontSize: '1.3rem' }}>Credenciales de prueba:</h3>
          <p style={{ color: '#555', marginBottom: '10px' }}>
            <strong>Admin:</strong> admin@example.com / adminpass
          </p>
          <p style={{ color: '#555', marginBottom: 0 }}>
            <strong>Usuario:</strong> crea tu cuenta en Register
          </p>
        </div>
      </div>
    </main>
  )
}
