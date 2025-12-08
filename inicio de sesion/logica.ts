export {}

const emailInput = document.getElementById('email') as HTMLInputElement;
const passwordInput = document.getElementById('password') as HTMLInputElement;
const loginButton = document.getElementById('login-btn') as HTMLButtonElement;

function handleLogin(event: Event): void {
      event.preventDefault(); 

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (email === '' || password === '') {
        alert('Por favor, ingresa tu correo electrónico y contraseña.');
        return;
    }
if (!email.includes('@') || !email.includes('.')) {
        alert('El formato del correo electrónico parece inválido.');
        return;
    }

    console.log('--- Datos de Inicio de Sesión ---');
    console.log(`Correo: ${email}`);
    console.log(`Contraseña: ${password.length} caracteres (no se muestra por seguridad)`);

    alert(`¡Inicio de sesión exitoso para ${email}! (Simulación)`);

    }

    if (loginButton) {
    loginButton.addEventListener('click', handleLogin);
} else {
    console.error('El botón de inicio de sesión no se encontró en el DOM.');
}

document.querySelectorAll('.social-button').forEach(button => {
    button.addEventListener('click', (event) => {
        const socialName = (event.target as HTMLElement).textContent;
        alert(`Iniciando sesión con ${socialName}... (Simulación de redirección)`);
    });
});