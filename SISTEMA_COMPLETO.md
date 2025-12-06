# Sistema de Gestión de Inventario y Ventas

Fullstack: **Next.js 14** (Frontend) + **Express.js** (Backend) + **MongoDB** (Base de datos)

## 📋 Características

✅ **Autenticación JWT** con roles (Admin/User)
✅ **Gestión de Productos** - CRUD completo
✅ **Gestión de Clientes** - Crear, editar, eliminar, listar
✅ **Módulo de Ventas** - Registrar ventas con múltiples productos
✅ **Reportes** - Estadísticas de ventas, productos y clientes
✅ **Dashboard** - Panel de control con resumen ejecutivo
✅ **Estilos elegantes** - Interfaz moderna y responsive

---

## 🚀 Instalación y Ejecución Local

### Backend (Express + MongoDB)

```powershell
cd backend
npm install
cp .env.example .env
# Editar .env con credenciales de MongoDB Atlas
npm run dev
```

**Variables de entorno (.env):**
```
PORT=4000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/proyecto?retryWrites=true&w=majority
JWT_SECRET=tu_secreto_seguro
FRONTEND_URL=http://localhost:3000
```

**Scripts disponibles:**
- `npm run dev` - Ejecutar con nodemon
- `npm run start` - Producción
- `npm run seed` - Crear usuario admin (admin@example.com / adminpass)

### Frontend (Next.js 14)

```powershell
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

**Variables de entorno (.env.local):**
```
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

Frontend disponible en: `http://localhost:3000`

---

## 📚 API REST - Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión

### Productos
- `GET /api/products` - Listar productos (público)
- `GET /api/products/:id` - Obtener producto
- `POST /api/products` - Crear (autenticado)
- `PUT /api/products/:id` - Editar (autenticado)
- `DELETE /api/products/:id` - Eliminar (admin)

### Clientes
- `GET /api/clients` - Listar clientes (público)
- `GET /api/clients/:id` - Obtener cliente
- `POST /api/clients` - Crear (autenticado)
- `PUT /api/clients/:id` - Editar (autenticado)
- `DELETE /api/clients/:id` - Eliminar (autenticado)

### Ventas
- `GET /api/sales` - Listar ventas (autenticado)
- `GET /api/sales/:id` - Obtener detalle de venta (autenticado)
- `POST /api/sales` - Registrar venta (autenticado)
- `DELETE /api/sales/:id` - Eliminar venta (autenticado)

### Reportes
- `GET /api/reports/sales-summary` - Resumen de ventas (autenticado)

Devuelve:
```json
{
  "totalVentas": 5,
  "montoTotal": "1250.50",
  "productoMásVendido": { "nombre": "Laptop", "cantidad": 3 },
  "clienteConMásCompras": { "nombre": "Juan", "compras": 2 }
}
```

---

## 🗂️ Estructura del Proyecto

```
backend/
├── src/
│   ├── config/
│   │   └── db.js              # Conexión MongoDB
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── clientController.js
│   │   ├── saleController.js
│   │   └── reportController.js
│   ├── middleware/
│   │   ├── auth.js            # Verificar JWT
│   │   └── role.js            # Validar roles
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Client.js
│   │   └── Sale.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── clients.js
│   │   ├── sales.js
│   │   └── reports.js
│   ├── utils/
│   │   └── jwt.js
│   └── seed/
│       └── seed.js
├── app.js
├── server.js
├── package.json
└── .env.example

frontend/
├── app/
│   ├── layout.jsx
│   ├── globals.css
│   ├── page.jsx               # Home
│   ├── login/
│   │   └── page.jsx
│   ├── register/
│   │   └── page.jsx
│   └── dashboard/
│       ├── layout.jsx         # Sidebar + navegación
│       ├── page.jsx           # Home dashboard
│       ├── products/
│       │   └── page.jsx
│       ├── clients/
│       │   └── page.jsx
│       ├── sales/
│       │   └── page.jsx
│       └── reports/
│           └── page.jsx
├── hooks/
│   ├── useApi.js
│   └── useAuth.js
├── package.json
├── next.config.js
└── vercel.json
```

---

## 🎨 Características de Diseño

- **Botones elegantes** con efecto hover radial
- **Inputs modernos** con focus visible
- **Sidebar dinámico** con navegación
- **Formularios centrados** y responsive
- **Tablas limpias** para listados
- **Tarjetas (cards)** para productos y estadísticas
- **Colores consistentes:** `#1a1a1a`, `#fff`, `#555`, `#999`

---

## 🔐 Modelos de Datos

### User
```js
{
  name: String,
  email: String (único),
  password: String (hasheado),
  role: "user" | "admin"
}
```

### Product
```js
{
  name: String,
  description: String,
  price: Number,
  createdBy: ObjectId (ref User)
}
```

### Client
```js
{
  name: String,
  email: String (único),
  phone: String,
  address: String,
  createdAt: Date
}
```

### Sale
```js
{
  clientId: ObjectId (ref Client),
  products: [
    { productId: ObjectId, quantity: Number, price: Number }
  ],
  total: Number,
  date: Date
}
```

---

## 📤 Despliegue

### Backend (Render)

1. Conecta tu repo a Render
2. Define variables de entorno:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `FRONTEND_URL` (URL de tu frontend en Vercel)
   - `PORT` (automático, generalmente 10000+)
3. Build: `npm install`
4. Start: `npm run start`

### Frontend (Vercel)

1. Conecta tu repo a Vercel
2. Define `NEXT_PUBLIC_API_URL` con la URL del backend en Render
3. Deploy automático

### Base de datos (MongoDB Atlas)

1. Crea cluster en [mongodb.com/atlas](https://mongodb.com/atlas)
2. Configura usuario y contraseña
3. Obtén string de conexión
4. Usa en `MONGO_URI` del backend

---

## 🧪 Ejemplos de uso

### Registrar usuario
```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Juan","email":"juan@example.com","password":"pass123"}'
```

### Login
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"adminpass"}'
```

### Crear cliente
```bash
curl -X POST http://localhost:4000/api/clients \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"name":"Carlos","email":"carlos@example.com","phone":"123456789","address":"Calle 1"}'
```

### Registrar venta
```bash
curl -X POST http://localhost:4000/api/sales \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{
    "clientId":"<CLIENT_ID>",
    "products":[
      {"productId":"<PRODUCT_ID>","quantity":2,"price":50},
      {"productId":"<PRODUCT_ID_2>","quantity":1,"price":100}
    ]
  }'
```

---

## ✅ Buenas Prácticas Aplicadas

- ✅ Autenticación segura con JWT
- ✅ Passwords hasheados con bcryptjs
- ✅ CORS configurado correctamente
- ✅ Manejo de errores centralizado
- ✅ Validación de entrada
- ✅ Relaciones entre modelos (referencias MongoDB)
- ✅ Separación de responsabilidades (MVC)
- ✅ Rutas protegidas por middleware
- ✅ Código limpio y comentado
- ✅ Estructura escalable

---

## 🛠️ Tecnologías Utilizadas

**Backend:**
- Express.js
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- Bcryptjs
- Helmet (seguridad)
- Morgan (logging)
- CORS

**Frontend:**
- Next.js 14 (App Router)
- React 18
- SWR (para fetch)

**Despliegue:**
- Render (backend)
- Vercel (frontend)
- MongoDB Atlas (BD)

---

## 📝 Licencia

MIT

---

## 🤝 Autor

Proyecto de demostración - Gestión de Inventario y Ventas
