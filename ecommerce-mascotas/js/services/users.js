// Mock service — Usuarios. Simula /auth y /me con localStorage.
const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms));

const USERS_KEY = "fw:users";
const SESSION_KEY = "fw:session";

function readUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch { return []; }
}
function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
function seed() {
  const users = readUsers();
  if (!users.length) {
    users.push({
      id: "u-demo", name: "Ana Rivera", email: "demo@fernwild.test", password: "fernwild24",
      addresses: [{ id: "a1", label: "Casa", street: "C/ de las Golondrinas 8", city: "Madrid", zip: "28012", phone: "600 000 000" }]
    });
    writeUsers(users);
  }
  return users;
}

export async function register({ name, email, password }) {
  await delay();
  const users = seed();
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error("Ya existe una cuenta con ese correo.");
  }
  const user = { id: `u-${Date.now()}`, name, email, password, addresses: [] };
  users.push(user);
  writeUsers(users);
  localStorage.setItem(SESSION_KEY, user.id);
  return sanitize(user);
}

export async function login(email, password) {
  await delay();
  const users = seed();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user || user.password !== password) throw new Error("Correo o contraseña incorrectos.");
  localStorage.setItem(SESSION_KEY, user.id);
  return sanitize(user);
}

// Simulación: siempre responde OK para no revelar si el correo existe.
export async function recover(email) {
  await delay(400);
  return { ok: true, sentTo: email };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function session() {
  const id = localStorage.getItem(SESSION_KEY);
  if (!id) return null;
  const user = seed().find((u) => u.id === id);
  return user ? sanitize(user) : null;
}

export async function update(patch) {
  await delay();
  const id = localStorage.getItem(SESSION_KEY);
  const users = seed();
  const user = users.find((u) => u.id === id);
  if (!user) throw new Error("Sesión no encontrada.");
  Object.assign(user, patch);
  writeUsers(users);
  return sanitize(user);
}

export async function addAddress(addr) {
  await delay();
  const id = localStorage.getItem(SESSION_KEY);
  const users = seed();
  const user = users.find((u) => u.id === id);
  if (!user) throw new Error("Sesión no encontrada.");
  const address = { ...addr, id: `a-${Date.now()}` };
  user.addresses.push(address);
  writeUsers(users);
  return address;
}

export async function removeAddress(addressId) {
  await delay();
  const id = localStorage.getItem(SESSION_KEY);
  const users = seed();
  const user = users.find((u) => u.id === id);
  if (!user) throw new Error("Sesión no encontrada.");
  user.addresses = user.addresses.filter((a) => a.id !== addressId);
  writeUsers(users);
  return user.addresses;
}

function sanitize(user) {
  const { password, ...rest } = user;
  return rest;
}