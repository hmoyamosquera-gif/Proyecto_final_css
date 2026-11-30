const botonCambiar = document.getElementById('btnCambiar');
const body = document.body;

botonCambiar.addEventListener('click', function() {

    body.classList.toggle('oscuro');

    if (body.classList.contains('oscuro')) {
        botonCambiar.textContent = "Volver al modo normal";
    } else {
        botonCambiar.textContent = "Cambiar plan";
    }
});