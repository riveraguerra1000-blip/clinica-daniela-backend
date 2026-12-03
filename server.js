import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'clinica-daniela-cambia-esto-en-produccion';
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
// --- Demo DB en memoria (cambiar a Postgres/MySQL en prod) ---
// Usuario inicial: admin@clinicadaniela.com / Admin123!
const users = [];
const hash = await bcrypt.hash('Admin123!', 10);
users.push({ id: 1, name: 'Admin Daniela', email: 'admin@clinicadaniela.com', passwordHash: hash, role: 'admin' });
const patients = [
  { id: 1, name: 'Ejemplo Paciente', email: 'paciente@ejemplo.com', phone: '55-0000-0000', date: '2026-12-05', service: 'Consulta general' }
];
function auth(req, res, next){
  const h = req.headers.authorization || '';
  const token = h.replace('Bearer ', '');
  if(!token) return res.status(401).json({ error: 'Sin token' });
  try { req.user = jwt.verify(token, JWT_SECRET); next(); } catch { return res.status(401).json({ error: 'Token invalido' }); }
}
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  const user = users.find(u => u.email?.toLowerCase() === String(email||'').toLowerCase());
  if(!user) return res.status(401).json({ error: 'Correo o contrasena incorrectos' });
  const ok = await bcrypt.compare(String(password||''), user.passwordHash);
  if(!ok) return res.status(401).json({ error: 'Correo o contrasena incorrectos' });
  const token = jwt.sign({ id: user.id, email: user.email, name: user.name, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});
app.get('/api/admin/me', auth, (req, res) => res.json({ user: req.user }));
app.get('/api/admin/patients', auth, (req, res) => res.json(patients));
app.post('/api/admin/patients', auth, (req, res) => {
  const p = { id: Date.now(), ...req.body };
  patients.push(p); res.status(201).json(p);
});
app.delete('/api/admin/patients/:id', auth, (req, res) => {
  const idx = patients.findIndex(p => String(p.id) === req.params.id);
  if(idx === -1) return res.status(404).json({ error: 'No encontrado' });
  patients.splice(idx, 1); res.json({ ok: true });
});
app.get('/', (req, res) => res.redirect('/login.html'));
app.listen(PORT, () => console.log(`Clinica Daniela backend en http://localhost:${PORT}`));
