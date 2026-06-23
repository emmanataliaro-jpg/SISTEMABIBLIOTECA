const STORAGE_KEY = 'bibliotecaLibros';
const initialBooks = [
  { codigo: '1398', nombre: 'Hola', autor: 'María', anio: '1980' }
];

function getSavedBooks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return [];

  try {
    return JSON.parse(saved) || [];
  } catch (error) {
    console.warn('No se pudo leer el almacenamiento local:', error);
    return [];
  }
}

function saveBooks(books) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function renderBooks() {
  const listado = document.getElementById('librosTabla');
  if (!listado) return;

  const books = [...initialBooks, ...getSavedBooks()];

  if (books.length === 0) {
    listado.innerHTML = '<tr><td colspan="4" class="text-center">No hay libros registrados.</td></tr>';
    return;
  }

  listado.innerHTML = books
    .map(
      (libro) =>
        `<tr><td>${libro.codigo}</td><td>${libro.nombre}</td><td>${libro.autor}</td><td>${libro.anio}</td></tr>`
    )
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const navRegistro = document.getElementById('btnRegistro');
  const navConsulta = document.getElementById('btnConsulta');
  const navMenu = document.getElementById('btnMenu');
  const guardarBtn = document.getElementById('btnGuardar');

  if (navRegistro) {
    navRegistro.addEventListener('click', () => {
      window.location.href = 'registro.html';
    });
  }

  if (navConsulta) {
    navConsulta.addEventListener('click', () => {
      window.location.href = 'consulta.html';
    });
  }

  if (navMenu) {
    navMenu.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }

  if (guardarBtn) {
    guardarBtn.addEventListener('click', (event) => {
      event.preventDefault();
      const codigo = document.getElementById('codigo').value.trim();
      const nombre = document.getElementById('nombre').value.trim();
      const autor = document.getElementById('autor').value.trim();
      const anio = document.getElementById('anio').value.trim();

      if (!codigo || !nombre || !autor || !anio) {
        alert('Por favor complete todos los campos antes de guardar.');
        return;
      }

      const nuevoLibro = { codigo, nombre, autor, anio };
      const librosGuardados = getSavedBooks();
      librosGuardados.push(nuevoLibro);
      saveBooks(librosGuardados);

      alert(`Libro guardado:\nCódigo: ${codigo}\nNombre: ${nombre}\nAutor: ${autor}\nAño: ${anio}`);
      document.getElementById('registroForm').reset();
    });
  }

  renderBooks();
});
