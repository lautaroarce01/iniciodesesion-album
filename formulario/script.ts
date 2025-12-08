export {};

const form = document.getElementById("formRegistro")! as HTMLFormElement; 

const password = document.getElementById("password")! as HTMLInputElement;
const confirmar = document.getElementById("confirmar")! as HTMLInputElement;

const verificar = document.getElementById("verificar")! as HTMLButtonElement;

const codigoInput = document.getElementById("codigo")! as HTMLInputElement;

let codigoGenerado: string = "";

verificar.addEventListener("click", () => {
    codigoGenerado = Math.floor(100000 + Math.random() * 900000).toString();
    alert("Código SMS simulado: " + codigoGenerado);
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (password.value !== confirmar.value) {
        alert("Las contraseñas no coinciden");
        return;
    }

    if (codigoInput.value !== codigoGenerado) {
        alert("Código de verificación incorrecto");
        return;
    }

    alert("Registro exitoso ✅");
    form.reset();
    codigoGenerado = "";
});