/* Espera a que cargue toda la página */
document.addEventListener("DOMContentLoaded", function(){

    const botonMenu = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".menu");

    botonMenu.addEventListener("click", function(){
        menu.classList.toggle("activo");
    });

    /* Cerrar menú al hacer clic fuera */
    document.addEventListener("click", function(event) {
        if (!menu.contains(event.target) && !botonMenu.contains(event.target)) {
            menu.classList.remove("activo");
        }
    });

    /* Cerrar menú al presionar Escape */
    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            menu.classList.remove("activo");
        }
    });

});