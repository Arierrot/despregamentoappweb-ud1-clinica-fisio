const formulario = document.querySelector("#formulario-cita");
const resultado = document.querySelector("#resultado-cita");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nombre = formulario.elements.nombre.value.trim();
  const dia = formulario.elements.dia.value;
  const diaLegible = new Date(`${dia}T12:00:00`).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  resultado.textContent = `Gracias, ${nombre}. Hemos anotado tu preferencia para el ${diaLegible}. Esta solicitud es una simulación: no se ha enviado ni guardado ningún dato.`;
  resultado.hidden = false;
  formulario.reset();
});
