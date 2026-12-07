const formulario = document.querySelector("#formulario-cita");
const resultado = document.querySelector("#resultado-cita");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  resultado.hidden = false;
  formulario.reset();
});
