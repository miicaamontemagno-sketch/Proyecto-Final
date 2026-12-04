export function normalizar(texto) {
  return (texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
}

export function inicial(nombre) {
  return (nombre || "?").trim().charAt(0).toUpperCase()
}
