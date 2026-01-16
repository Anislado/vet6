function registrar() {
    const cuenta = document.getElementById("cuenta").value;
    const password = document.getElementById("password").value;
    const msg = document.getElementById("msg");

    if (cuenta === "" || password === "") {
        msg.textContent = "Llena todos los campos para registrarte";
        msg.style.color = "red";
        return;
    }

    // Guardar en localStorage
    localStorage.setItem("cuenta", cuenta);
    localStorage.setItem("password", password);

    msg.textContent = "Registro exitoso. Ahora inicia sesión.";
    msg.style.color = "green";
}

function login() {
    const cuenta = document.getElementById("cuenta").value;
    const password = document.getElementById("password").value;
    const msg = document.getElementById("msg");

    const cuentaGuardada = localStorage.getItem("cuenta");
    const passwordGuardada = localStorage.getItem("password");

    if (cuenta === cuentaGuardada && password === passwordGuardada) {
        window.location.href = "menu.html";
    } else {
        msg.textContent = "Usuario o contraseña incorrectos";
        msg.style.color = "red";
    }
}
