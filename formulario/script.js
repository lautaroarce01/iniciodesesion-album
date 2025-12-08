var form = document.getElementById("formRegistro");
var password = document.getElementById("password");
var confirmar = document.getElementById("confirmar");
var verificar = document.getElementById("verificar");
var codigoInput = document.getElementById("codigo");
var codigoGenerado = "";
verificar.addEventListener("click", function () {
    codigoGenerado = Math.floor(100000 + Math.random() * 900000).toString();
    alert("Código SMS simulado: " + codigoGenerado);
});
form.addEventListener("submit", function (e) {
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
