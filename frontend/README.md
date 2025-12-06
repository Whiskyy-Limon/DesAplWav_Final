# Frontend (Next.js 14 - App Router)

Instalación y ejecución:

```powershell
cd frontend
npm install
npm run dev
```

Config:
- Copiar `.env.example` a `.env.local` o usar variables en Vercel
- `NEXT_PUBLIC_API_URL` apunta a `http://localhost:4000/api` por defecto

Rutas relevantes:
- `/login` - login
- `/register` - registro
- `/dashboard` - lista/crea productos (usa token en localStorage)

Despliegue:
- Subir a Vercel, definir `NEXT_PUBLIC_API_URL` apuntando a la URL del backend desplegado.
