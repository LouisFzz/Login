function registrar() {
  let usuario = document.getElementById("reg-user").value;
  let pass = document.getElementById("reg-pass").value;
  let mensaje = document.getElementById("mensaje");

  if (usuario === "" || pass === "") {
    mensaje.innerText = "Por favor llena todos los campos.";
    return;
  }

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || {};

  if (usuarios[usuario]) {
    mensaje.innerText = "Ese usuario ya existe.";
    return;
  }

  usuarios[usuario] = pass;
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  mensaje.style.color = "green";
  mensaje.innerText = "Registro exitoso. Ahora inicia sesión.";
  toggleForm();
}

function login() {
  let usuario = document.getElementById("login-user").value;
  let pass = document.getElementById("login-pass").value;
  let mensaje = document.getElementById("mensaje");

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || {};

  if (usuarios[usuario] && usuarios[usuario] === pass) {
    mensaje.style.color = "green";
    mensaje.innerText = "Bienvenido, " + usuario + " ✅";
    // Redirección a otra página (home.html)
    setTimeout(() => {
      window.location.href = "WikiHuTao.html";
    }, 1000);
  } else {
    mensaje.style.color = "red";
    mensaje.innerText = "Usuario o contraseña incorrectos.";
  }
}

function toggleForm() {
  let loginForm = document.getElementById("login-form");
  let regForm = document.getElementById("register-form");
  let formTitle = document.getElementById("form-title");
  let toggleText = document.getElementById("toggle-text");

  if (loginForm.style.display === "none") {
    loginForm.style.display = "block";
    regForm.style.display = "none";
    formTitle.innerText = "Login";
    toggleText.innerText = "¿No tienes cuenta? ";
  } else {
    loginForm.style.display = "none";
    regForm.style.display = "block";
    formTitle.innerText = "Registro";
    toggleText.innerText = "¿Ya tienes cuenta? ";
  }
  document.getElementById("mensaje").innerText = "";
}
