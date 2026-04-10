function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    const loading = document.getElementById("loading");
    const error = document.getElementById("error");

    error.classList.add("hidden");
    loading.classList.remove("hidden");

    // Simulación de validación (2 segundos)
    setTimeout(() => {
        loading.classList.add("hidden");

        // Usuario y contraseña correctos
        if (user === "admin" && pass === "1234") {
            document.getElementById("login-box").classList.add("hidden");
            document.getElementById("main-content").classList.remove("hidden");
        } else {
            error.classList.remove("hidden");
        }
    }, 2000);
}

function logout() {
    document.getElementById("main-content").classList.add("hidden");
    document.getElementById("login-box").classList.remove("hidden");
}