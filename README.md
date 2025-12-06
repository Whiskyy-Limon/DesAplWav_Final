Proyecto Fullstack: Next.js (Frontend) + Express + MongoDB (Backend)

Estructura principal:
- `/backend` - Express API con JWT + Mongoose (productos CRUD)
- `/frontend` - Next.js 14 (App Router) UI para login/register/dashboard

Pasos rápidos para ejecutar localmente:

1) Backend

```powershell
cd backend
npm install
cp .env.example .env    # editar MONGO_URI y JWT_SECRET
npm run dev
```

2) Frontend

```powershell
cd frontend
npm install
cp .env.example .env    # ajustar NEXT_PUBLIC_API_URL si es necesario
npm run dev
```

Endpoints útiles:
- `POST /api/auth/register` { name, email, password }
- `POST /api/auth/login` { email, password }
- `GET /api/products`
- `POST /api/products` (requires Bearer token)
- `DELETE /api/products/:id` (requires admin role)

Ver `backend/render.yaml` y `frontend/vercel.json` para despliegue.
