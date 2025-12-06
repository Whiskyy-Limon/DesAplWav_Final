import { useState, useEffect } from 'react'

export function useAuth(){
  const [user, setUser] = useState(null)
  useEffect(()=>{
    try{
      const raw = localStorage.getItem('user')
      if (raw) setUser(JSON.parse(raw))
    }catch(e){ setUser(null) }
  },[])
  const logout = () => { localStorage.removeItem('user'); localStorage.removeItem('token'); setUser(null) }
  return { user, logout }
}
