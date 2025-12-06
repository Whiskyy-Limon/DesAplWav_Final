"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function RegisterPage(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const router = useRouter()

  const submit = async (e) => {
    e.preventDefault(); setError(null);
    try{
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      })
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Register failed')
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      router.push('/dashboard')
    } catch (err) { setError(err.message) }
  }

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
      <div style={{ maxWidth: '400px', width: '100%', backgroundColor: '#fff', padding: '40px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', color: '#1a1a1a', marginBottom: '30px', fontSize: '1.8rem' }}>Register</h2>
        <form onSubmit={submit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#555', fontWeight: '600' }}>Name</label>
            <input className="input-elegante" type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="Tu nombre" required />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#555', fontWeight: '600' }}>Email</label>
            <input className="input-elegante" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="tu@email.com" required />
          </div>
          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#555', fontWeight: '600' }}>Password</label>
            <input className="input-elegante" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" required />
          </div>
          <button type="submit" className="boton-elegante" style={{ width: '100%', marginBottom: '20px' }}>Register</button>
        </form>
        {error && <p style={{ color: '#d32f2f', textAlign: 'center', marginBottom: '20px', fontSize: '0.95rem' }}>{error}</p>}
        <p style={{ textAlign: 'center', color: '#999', marginTop: '20px' }}>
          ¿Ya tienes cuenta? <a href="/login" style={{ color: '#1a1a1a', fontWeight: 'bold', textDecoration: 'none' }}>Inicia sesión aquí</a>
        </p>
      </div>
    </main>
  )
}
