const btn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

btn.addEventListener("click", () => {
    menu.classList.toggle("active");
});


const imagenes = document.querySelectorAll(".imagenes img");

imagenes.forEach(img => {
    img.addEventListener("click", () => {
        const ventana = window.open();
        ventana.document.write(`<img src="${img.src}" style="width:100%">`);
    });
});


let visitas = localStorage.getItem("visitas");

visitas = visitas ? parseInt(visitas) + 1 : 1;

localStorage.setItem("visitas", visitas);

console.log("Visitas:", visitas);