# Backend (Express + MongoDB + JWT)

Instalación y ejecución:

```powershell
cd backend
npm install
cp .env.example .env  # configurar MONGO_URI y JWT_SECRET
npm run dev
```

Variables de entorno (en `.env`):
- `MONGO_URI` - string de conexión a MongoDB Atlas
- `JWT_SECRET` - secreto para firmar JWT
- `FRONTEND_URL` - URL del frontend (ej: http://localhost:3000)

Endpoints principales:
- `POST /api/auth/register` -> registra usuario
- `POST /api/auth/login` -> login y recibe token
- `GET /api/products` -> lista productos (público)
- `POST /api/products` -> crea producto (autenticado)
- `DELETE /api/products/:id` -> borrar producto (admin)

Despliegue en Render:
 - Añadir variables de entorno en el panel de Render según `.env.example`
 - `render.yaml` incluido como ejemplo
