// ============================================
// EJEMPLOS DE FETCH PARA LA API
// ============================================

const API_URL = process.env.NEXT_PUBLIC_API_URL; // http://localhost:4000/api
let token = localStorage.getItem('token');

// ============================================
// 1. AUTENTICACIÓN
// ============================================

// REGISTER
async function register(name, email, password) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  const data = await res.json();
  if (res.ok) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data;
  }
  throw new Error(data.message);
}

// LOGIN
async function login(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (res.ok) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data;
  }
  throw new Error(data.message);
}

// ============================================
// 2. PRODUCTOS
// ============================================

// LISTAR PRODUCTOS
async function getProducts() {
  const res = await fetch(`${API_URL}/products`);
  return res.json();
}

// CREAR PRODUCTO
async function createProduct(name, description, price) {
  const res = await fetch(`${API_URL}/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ name, description, price })
  });
  if (!res.ok) throw new Error((await res.json()).message);
  return res.json();
}

// ELIMINAR PRODUCTO
async function deleteProduct(id) {
  const res = await fetch(`${API_URL}/products/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!res.ok) throw new Error((await res.json()).message);
  return res.json();
}

// ============================================
// 3. CLIENTES
// ============================================

// LISTAR CLIENTES
async function getClients() {
  const res = await fetch(`${API_URL}/clients`);
  return res.json();
}

// CREAR CLIENTE
async function createClient(name, email, phone, address) {
  const res = await fetch(`${API_URL}/clients`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ name, email, phone, address })
  });
  if (!res.ok) throw new Error((await res.json()).message);
  return res.json();
}

// ACTUALIZAR CLIENTE
async function updateClient(id, name, email, phone, address) {
  const res = await fetch(`${API_URL}/clients/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ name, email, phone, address })
  });
  if (!res.ok) throw new Error((await res.json()).message);
  return res.json();
}

// ELIMINAR CLIENTE
async function deleteClient(id) {
  const res = await fetch(`${API_URL}/clients/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!res.ok) throw new Error((await res.json()).message);
  return res.json();
}

// ============================================
// 4. VENTAS
// ============================================

// LISTAR VENTAS
async function getSales() {
  const res = await fetch(`${API_URL}/sales`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return res.json();
}

// CREAR VENTA
async function createSale(clientId, products) {
  // products: [{ productId, quantity, price }, ...]
  const res = await fetch(`${API_URL}/sales`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ clientId, products })
  });
  if (!res.ok) throw new Error((await res.json()).message);
  return res.json();
}

// OBTENER DETALLE DE VENTA
async function getSaleDetail(id) {
  const res = await fetch(`${API_URL}/sales/${id}`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return res.json();
}

// ELIMINAR VENTA
async function deleteSale(id) {
  const res = await fetch(`${API_URL}/sales/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!res.ok) throw new Error((await res.json()).message);
  return res.json();
}

// ============================================
// 5. REPORTES
// ============================================

// OBTENER RESUMEN DE VENTAS
async function getSalesSummary() {
  const res = await fetch(`${API_URL}/reports/sales-summary`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const data = await res.json();
  console.log('Resumen:', data);
  // {
  //   totalVentas: 5,
  //   montoTotal: "1250.50",
  //   productoMásVendido: { nombre: "Laptop", cantidad: 3 },
  //   clienteConMásCompras: { nombre: "Juan", compras: 2 }
  // }
  return data;
}

// ============================================
// EJEMPLO DE USO EN REACT
// ============================================

/*
import { useEffect, useState } from 'react'

export default function ProductsComponent() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    (async () => {
      const data = await getProducts()
      setProducts(data)
    })()
  }, [])

  return (
    <div>
      {products.map(p => (
        <div key={p._id}>
          <h3>{p.name}</h3>
          <p>${p.price}</p>
        </div>
      ))}
    </div>
  )
}
*/

// ============================================
// NOTAS
// ============================================

/*
- Siempre incluir el header 'Authorization: Bearer <token>' en rutas protegidas
- El token se guarda en localStorage después de login/register
- Si el token expira, se pierde la sesión (implementar refresh tokens para producción)
- Las URLs deben coincidir con el backend (revisar .env.local)
- Para errores, siempre hacer await res.json() para obtener el mensaje
- Las relaciones se populan automáticamente en el backend (clientId, productId)
*/
