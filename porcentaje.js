const ctxBar = document.getElementById("projectsBarChart").getContext("2d");
const ctxDonut = document.getElementById("skillsDonutChart").getContext("2d");

const centerTextPlugin = {
  id: "centerText",
  afterDraw(chart) {
    const { width } = chart;
    const ctx = chart.ctx;

    ctx.save();
    ctx.font = "bold 24px Arial";
    ctx.fillStyle = "#333";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // calcular centro exacto de la dona
    const x = width / 2;
    const y =
      chart.chartArea.top + (chart.chartArea.bottom - chart.chartArea.top) / 2;
    const value = chart.data.datasets[0].data[0] || 0;

    ctx.fillText(value + "%", x, y);
    ctx.restore();
  },
};

const skillData = {
  html: { dominio: 85, proyectos: 6 },
  css: { dominio: 75, proyectos: 5 },
  js: { dominio: 70, proyectos: 4 },
  python: { dominio: 90, proyectos: 10 },
  react: { dominio: 60, proyectos: 2 },
  btrap: { dominio: 65, proyectos: 3 },
  mysql: { dominio: 80, proyectos: 5 },
  aiven: { dominio: 50, proyectos: 1 },
};

// 1) Barra lateral con proyectos totales
let projectsBarChart = new Chart(ctxBar, {
  type: "bar",
  data: {
    labels: Object.keys(skillData), // html, css, js, etc.
    datasets: [
      {
        label: "Proyectos",
        data: Object.values(skillData).map((d) => d.proyectos),
        backgroundColor: "rgba(54, 162, 235, 0.7)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderRadius: 15,
        borderWidth: 1,
      },
    ],
  },
  options: {
    indexAxis: "y", //  convierte en barra horizontal
    responsive: true,
    scales: {
      x: { beginAtZero: true },
    },
  },
});

const gradient = ctxDonut.createLinearGradient(0, 0, 0, 200);
gradient.addColorStop(0, "#AEEFFF"); // azul hielo
gradient.addColorStop(0.5, "#7FDBFF"); // azul más intenso
gradient.addColorStop(1, "#E0FFFF"); // azul casi blanco

// 2) Gráfico de dona (inicia vacío)
let skillsDonutChart = new Chart(ctxDonut, {
  type: "doughnut",
  data: {
    labels: ["Dominio", "Restante"],
    datasets: [
      {
        data: [0, 100],
        backgroundColor: [gradient, "rgba(200,200,200,0.3)"],
        borderColor: ["#4bc0c0", "#cccccc"],
        borderWidth: 1,
      },
    ],
  },
  options: {
    responsive: true,
    cutout: "70%", //  hace la dona más estilizada
    plugins: {
      legend: { position: "bottom" },
    },
  },
  plugins: [centerTextPlugin],
});

// 3) Evento para actualizar la dona según la tecnología seleccionada
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".skill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const skill = btn.dataset.skill;
      const data = skillData[skill];
      if (!data) return;

      //  mostrar nombre de la tecnología debajo del gráfico de barras
      const contenedor = document.getElementById("text-skills");
      contenedor.innerHTML = `<h3 style="text-align:center;">${skill.toUpperCase()}</h3>`;

      // Actualizar gráfico de dona
      skillsDonutChart.data.datasets[0].data = [
        data.dominio,
        100 - data.dominio,
      ];
      skillsDonutChart.update();
    });
  });
});
