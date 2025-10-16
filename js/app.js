document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("login-form");
    const welcomeWindow = document.getElementById("welcome-window");
    const usernameDisplay = document.getElementById("username-display");
    const userInfo = document.getElementById("user-info");
    const accessDate = document.getElementById("access-date");
    const logoutBtn = document.getElementById("logout-btn");
  
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
  
      const username = loginForm.usuario.value.trim();
      const password = loginForm.password.value.trim();
  
      if (username === "" || password === "") {
        alert("Por favor, rellena todos los campos.");
        return;
      }
  
      // Validación básica (en producción se haría con backend)
      if (username === password) {
        // Mostrar ventana bienvenida
        usernameDisplay.textContent = username;
        userInfo.textContent = username;
        accessDate.textContent = new Date().toLocaleString();
  
        loginForm.classList.add("hidden");
        welcomeWindow.classList.remove("hidden");
      } else {
        alert("Usuario o contraseña incorrectos. Para probar, ingresa el mismo texto en ambos campos.");
      }
    });
  
    logoutBtn.addEventListener("click", () => {
      // Volver al formulario
      loginForm.classList.remove("hidden");
      welcomeWindow.classList.add("hidden");
      loginForm.reset();
    });
  });
  