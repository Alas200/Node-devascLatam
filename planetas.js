// Módulo de registro planetario
const planetas = [
  {
    nombre: "Titán",
    descripcion: "La luna más grande de Saturno, con lagos de metano y atmósfera densa.",
    descubiertoEn: 1655,
    tipo: "Luna Helada",
    distanciaALuz: "1.4 mil millones de km"
  },
  {
    nombre: "Próxima Centauri b",
    descripcion: "Un exoplaneta rocoso en la zona habitable de su estrella más cercana.",
    descubiertoEn: 2016,
    tipo: "Exoplaneta Rocoso",
    distanciaALuz: "4.24 años luz"
  },
  {
    nombre: "Kepler-22b",
    descripcion: "El primer exoplaneta descubierto por Kepler en la zona habitable de una estrella similar al Sol.",
    descubiertoEn: 2011,
    tipo: "Supertierra / Neptuno cálido",
    distanciaALuz: "600 años luz"
  },
  {
    nombre: "TRAPPIST-1e",
    descripcion: "Exoplaneta de tamaño terrestre con alta probabilidad de agua líquida en la superficie.",
    descubiertoEn: 2017,
    tipo: "Terrestre",
    distanciaALuz: "39 a 40 años luz"
  }
];

// Exportación mediante el sistema de módulos CommonJS
module.exports = planetas;