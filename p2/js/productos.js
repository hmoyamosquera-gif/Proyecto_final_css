document.addEventListener("DOMContentLoaded", function() {
    const btnCambiar = document.getElementById("btnCambiar");

    if (btnCambiar) {
        btnCambiar.addEventListener("click", function() {
            document.body.classList.toggle("modo-oscuro");
        });
    }
});