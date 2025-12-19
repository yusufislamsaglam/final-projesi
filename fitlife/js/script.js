const hamburgermenu = document.querySelector(".hamburgermenu");

const navLinks = document.getElementById("nav-links");

hamburgermenu.addEventListener("click", () => {

navLinks.classList.toggle("active");

})