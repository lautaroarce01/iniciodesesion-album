var emailInput = document.getElementById('email');
var passwordInput = document.getElementById('password');
var loginButton = document.getElementById('login-btn');
function handleLogin(event) {
    event.preventDefault();
    var email = emailInput.value.trim();
    var password = passwordInput.value.trim();
    if (email === '' || password === '') {
        alert('Por favor, ingresa tu correo electrónico y contraseña.');
        return;
    }
    if (!email.includes('@') || !email.includes('.')) {
        alert('El formato del correo electrónico parece inválido.');
        return;
    }
    console.log('--- Datos de Inicio de Sesión ---');
    console.log("Correo: ".concat(email));
    console.log("Contrase\u00F1a: ".concat(password.length, " caracteres (no se muestra por seguridad)"));
    alert("\u00A1Inicio de sesi\u00F3n exitoso para ".concat(email, "! (Simulaci\u00F3n)"));
}
if (loginButton) {
    loginButton.addEventListener('click', handleLogin);
}
else {
    console.error('El botón de inicio de sesión no se encontró en el DOM.');
}
document.querySelectorAll('.social-button').forEach(function (button) {
    button.addEventListener('click', function (event) {
        var socialName = event.target.textContent;
        alert("Iniciando sesi\u00F3n con ".concat(socialName, "... (Simulaci\u00F3n de redirecci\u00F3n)"));
    });
});
