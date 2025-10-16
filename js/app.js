// Variables DOM
const loginForm = document.getElementById('login-form');
const welcomeScreen = document.getElementById('welcome-screen');
const historialUsuarios = document.getElementById('historial-usuarios');
const formComentarios = document.getElementById('form-comentarios');

const nombreUsuarioSpan = document.getElementById('nombre-usuario');
const listaUsuarios = document.getElementById('lista-usuarios');
const btnEliminarSeleccionados = document.getElementById('btn-eliminar-seleccionados');

const btnVerHistorial = document.getElementById('btn-ver-historial');
const btnComentario = document.getElementById('btn-comentario');
const btnLogout = document.getElementById('btn-logout');

const btnVolverHistorial = document.getElementById('btn-volver-historial');
const btnVolverComentario = document.getElementById('btn-volver-comentario');
const btnEnviarComentario = document.getElementById('btn-enviar-comentario');

const usuarioInput = document.getElementById('usuario');
const passwordInput = document.getElementById('password');
const comentarioInput = document.getElementById('comentario');
const btnLogin = document.getElementById('btn-login');

// Guardar usuarios en localStorage
function guardarUsuario(usuario, password) {
  let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
  usuarios.push({ usuario, password });
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
}

// Cargar usuarios y mostrarlos en el historial
function cargarUsuarios() {
  listaUsuarios.innerHTML = '';
  let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
  usuarios.forEach((u, index) => {
    const li = document.createElement('li');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.dataset.index = index;
    li.appendChild(checkbox);

    const texto = document.createTextNode(` Usuario: ${u.usuario} | Contraseña: ${u.password}`);
    li.appendChild(texto);

    listaUsuarios.appendChild(li);
  });
  btnEliminarSeleccionados.disabled = true;
}

// Eliminar usuarios seleccionados
function eliminarSeleccionados() {
  let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
  const checkboxes = listaUsuarios.querySelectorAll('input[type="checkbox"]:checked');
  const indicesEliminar = Array.from(checkboxes).map(cb => Number(cb.dataset.index));
  usuarios = usuarios.filter((_, i) => !indicesEliminar.includes(i));
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
  cargarUsuarios();
}

// Manejar habilitar/deshabilitar botón eliminar
listaUsuarios.addEventListener('change', () => {
  const anyChecked = listaUsuarios.querySelector('input[type="checkbox"]:checked') !== null;
  btnEliminarSeleccionados.disabled = !anyChecked;
});

// Mostrar pantalla principal (login)
function mostrarLogin() {
  loginForm.classList.remove('hidden');
  welcomeScreen.classList.add('hidden');
  historialUsuarios.classList.add('hidden');
  formComentarios.classList.add('hidden');
  usuarioInput.value = '';
  passwordInput.value = '';
  comentarioInput.value = '';
}

// Mostrar pantalla bienvenida
function mostrarBienvenida(usuario) {
  nombreUsuarioSpan.textContent = usuario;
  loginForm.classList.add('hidden');
  welcomeScreen.classList.remove('hidden');
  historialUsuarios.classList.add('hidden');
  formComentarios.classList.add('hidden');
}

// Mostrar historial usuarios
function mostrarHistorial() {
  cargarUsuarios();
  loginForm.classList.add('hidden');
  welcomeScreen.classList.add('hidden');
  historialUsuarios.classList.remove('hidden');
  formComentarios.classList.add('hidden');
}

// Mostrar formulario comentarios
function mostrarComentario() {
  comentarioInput.value = '';
  loginForm.classList.add('hidden');
  welcomeScreen.classList.add('hidden');
  historialUsuarios.classList.add('hidden');
  formComentarios.classList.remove('hidden');
}

// Validar usuario y contraseña (puedes mejorar la validación)
function validarLogin(usuario, password) {
  return usuario.trim() !== '' && password.trim() !== '';
}

// Eventos

loginForm.addEventListener('submit', e => {
  e.preventDefault();
  const usuario = usuarioInput.value.trim();
  const password = passwordInput.value.trim();

  if (!validarLogin(usuario, password)) {
    alert('Por favor ingresa usuario y contraseña.');
    return;
  }

  guardarUsuario(usuario, password);
  mostrarBienvenida(usuario);
});

btnLogout.addEventListener('click', () => {
  mostrarLogin();
});

btnVerHistorial.addEventListener('click', () => {
  mostrarHistorial();
});

btnComentario.addEventListener('click', () => {
  mostrarComentario();
});

btnVolverHistorial.addEventListener('click', () => {
  mostrarBienvenida(nombreUsuarioSpan.textContent);
});

btnVolverComentario.addEventListener('click', () => {
  mostrarBienvenida(nombreUsuarioSpan.textContent);
});

btnEliminarSeleccionados.addEventListener('click', () => {
  eliminarSeleccionados();
});

btnEnviarComentario.addEventListener('click', () => {
  const comentario = comentarioInput.value.trim();
  if (comentario === '') {
    alert('Por favor escribe un comentario.');
    return;
  }
  alert(`Gracias por tu comentario:\n"${comentario}"`);
  mostrarBienvenida(nombreUsuarioSpan.textContent);
});

// Deshabilitar botón eliminar si no hay seleccionados
listaUsuarios.addEventListener('change', () => {
  const checked = listaUsuarios.querySelectorAll('input[type="checkbox"]:checked').length > 0;
  btnEliminarSeleccionados.disabled = !checked;
});

// Mostrar login al cargar
mostrarLogin();
