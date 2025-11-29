// app.js — versión funcional sin backend real (respuesta simulada)

let chartInstance = null;

document.addEventListener("DOMContentLoaded", () => {
  actualizarEstadisticasSimuladas();
  inicializarGrafica();

  document.getElementById("datasetBtn").addEventListener("click", consultarDataset);
  document.getElementById("apiBtn").addEventListener("click", consultarAPI);
});

/* ------------------- DATOS FALSOS -------------------- */

const datosSimulados = {
  urls: { total: 1450, recientes: 57, mas_visitada: "/abc123" },
  clicks: { total: 9821, promedio_diario: 1300 },
  usuarios: { activos: 324, nuevos_hoy: 12 },
  diario: [
    { dia: "Lun", clicks: 120 },
    { dia: "Mar", clicks: 190 },
    { dia: "Mié", clicks: 300 }
  ]
};

/* ------------------- CARDS -------------------- */

function actualizarEstadisticasSimuladas() {
  document.getElementById("totalUrls").textContent = "1,450";
  document.getElementById("totalClicks").textContent = "9,821";
  document.getElementById("activeUsers").textContent = "324";
  document.getElementById("urlsHoy").textContent = "57";
}

/* ------------------- GRÁFICA -------------------- */

function inicializarGrafica() {
  const ctx = document.getElementById("chart").getContext("2d");

  const data = {
    labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
    datasets: [{
      label: "Clicks por día",
      data: [120, 190, 300, 250, 220, 310, 150],
      borderWidth: 3,
      borderColor: "#0d6efd",
      fill: false
    }]
  };

  if (chartInstance) chartInstance.destroy();
  chartInstance = new Chart(ctx, { type: "line", data });
}

/* ------------------- CONSULTAR DATASET -------------------- */

async function consultarDataset() {
  const dataset = document.getElementById("datasetSelect").value;
  const output = document.getElementById("datasetResult");

  if (!dataset) {
    output.textContent = "Seleccione un dataset válido.";
    return;
  }

  output.textContent = "Cargando…";

  // Simular respuesta del backend
  await new Promise(res => setTimeout(res, 700));

  output.textContent = JSON.stringify(datosSimulados[dataset], null, 2);
}

/* ------------------- CONSULTA MANUAL -------------------- */

async function consultarAPI() {
  const param = document.getElementById("urlInput").value.trim();
  const output = document.getElementById("apiResult");

  if (!param) {
    output.textContent = "Ingrese un parámetro.";
    return;
  }

  output.textContent = "Cargando…";

  // Simulación de respuesta
  await new Promise(res => setTimeout(res, 700));

  output.textContent = JSON.stringify({
    mensaje: "Simulación API exitosa",
    parametro: param,
    fecha: new Date().toISOString()
  }, null, 2);
}
