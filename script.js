
document.addEventListener("DOMContentLoaded", function() {

    const menuButton = document.querySelector(".menu-button");
    const closeButton = document.querySelector(".close-menu");
    const sideMenu = document.querySelector(".side-menu");
    const menuOverlay = document.querySelector(".menu-overlay");

    menuButton.onclick = function() {
        sideMenu.classList.add("active");
        menuOverlay.classList.add("active");
    };

    closeButton.onclick = function() {
        sideMenu.classList.remove("active");
        menuOverlay.classList.remove("active");
    };

    menuOverlay.onclick = function() {
        sideMenu.classList.remove("active");
        menuOverlay.classList.remove("active");
    };

});
