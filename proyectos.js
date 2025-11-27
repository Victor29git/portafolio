const proyectos = [
  {
    imagen: "static/gestor-academico.png",
    titulo: "Gestor de Tareas",
    descripcion:
      "Aplicación web para crear, editar y eliminar tareas de manera sencilla.",
    tecnologias: ["HTML", "CSS", "JavaScript", "Flask"],
    links: {
      github: "https://github.com/Victor29git/Gestor-Academico-App",
    },
  },
  {
    imagen: "static/naturasale.png",
    titulo: "Tienda online",
    descripcion: "Tienda online con carrito de compras.",
    tecnologias: ["HTML", "CSS", "JavaScript", "Flask"],
    links: {
      github: "https://github.com/Victor29git/Gestor-Academico-App",
    },
  },
];

function mostrarProyectos() {
  const contenedor = document.getElementById("cards-proyect");

  proyectos.forEach((proyecto) => {
    const div = document.createElement("div");
    div.className = "proyect-card";

    div.innerHTML = `
      <img class="proyect-img" src="${proyecto.imagen}" alt="${
      proyecto.titulo
    }">
      <h3>${proyecto.titulo}</h3>
      <p>${proyecto.descripcion}</p>
      <span class="tec-list">${proyecto.tecnologias.join(" ")}</span>
      <div class="links">
        <a href="${
          proyecto.links.github
        }" target="_blank" class="fab fa-github">
        </a>
      </div>
    `;

    contenedor.appendChild(div);
  });
}

document.addEventListener("DOMContentLoaded", mostrarProyectos);
