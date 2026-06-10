const dataEvento = new Date("December 16, 2026 16:00:00").getTime();

const diasElemento = document.getElementById("dias");
const horasElemento = document.getElementById("horas");
const minutosElemento = document.getElementById("minutos");
const segundosElemento = document.getElementById("segundos");

const contador = setInterval(function () {
  const agora = new Date().getTime();
  const distancia = dataEvento - agora;

  const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

  diasElemento.innerText = dias < 10 ? `0${dias}` : dias;
  horasElemento.innerText = horas < 10 ? `0${horas}` : horas;
  minutosElemento.innerText = minutos < 10 ? `0${minutos}` : minutos;
  segundosElemento.innerText = segundos < 10 ? `0${segundos}` : segundos;

  if (distancia < 0) {
    clearInterval(contador);

    diasElemento.innerText = "00";
    horasElemento.innerText = "00";
    minutosElemento.innerText = "00";
    segundosElemento.innerText = "00";
  }
}, 1000);