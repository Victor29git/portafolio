const tecnologias = [
  { nombre: "HTML", imagen: "static/html.png" },
  { nombre: "CSS", imagen: "static/css.jpg" },
  { nombre: "JS", imagen: "static/descarga.png" },
  { nombre: "PYTHON", imagen: "static/python.jpg" },
  { nombre: "REACT", imagen: "static/react.png" },
  { nombre: "BTRAP", imagen: "static/bootstrap.jpeg" },
  { nombre: "MYSQL", imagen: "static/mysql.png" },
  { nombre: "AIVEN", imagen: "static/aiven.png" },
];

function mostrarTecnologias() {
  const contenedor = document.getElementById("cards-tec");

  tecnologias.forEach((tech) => {
    const div = document.createElement("div");
    div.className = "img-tec-container skill-btn"; // ✅ le damos clase skill-btn
    div.dataset.skill = tech.nombre.toLowerCase(); // ✅ atributo para linkear con skillData

    div.innerHTML = `
      <img class="tec-img" src="${tech.imagen}" alt="${tech.nombre}">
      <h2>${tech.nombre}</h2>
    `;

    contenedor.appendChild(div);
  });
}

document.addEventListener("DOMContentLoaded", mostrarTecnologias);
