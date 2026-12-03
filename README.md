# Clinica Daniela - Backend
Login con correo + Admin dark themed. Hecho desde cero, sin base de datos externa (demo en memoria).
## Requisitos
Node.js 18+ (node -v)
## Pasos
1. Descomprime el zip
2. Abre terminal en la carpeta: cd clinica-daniela-backend
3. Instala: npm install
4. (Opcional) Crea .env desde .env.example y cambia JWT_SECRET
5. Corre: npm start  (o npm run dev)
6. Abre: http://localhost:3000
7. Login demo: admin@clinicadaniela.com / Admin123!
8. Te redirige a /admin.html (dark). Ahi puedes agregar / ver / eliminar pacientes.
## Cambiar el usuario admin
En server.js busca users.push y cambia email + contrasena (se hashea con bcrypt).
## API
POST /api/auth/login {email,password} -> {token,user}
GET /api/admin/me (Bearer token)
GET/POST /api/admin/patients (Bearer token)
DELETE /api/admin/patients/:id (Bearer token)
## A produccion
- Cambia JWT_SECRET, cambia la contrasena demo, usa HTTPS y una DB real (Postgres/MySQL) en lugar del array en memoria.
