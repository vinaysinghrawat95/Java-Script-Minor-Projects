const container = document.querySelector(".container");
const body = document.querySelector("body");
const slider = document.querySelector(".slider");


container.addEventListener("click", () => {
    container.classList.toggle("active");
    body.classList.toggle("dark");
    slider.classList.toggle("white");
    container.classList.toggle("lightBlue");

});