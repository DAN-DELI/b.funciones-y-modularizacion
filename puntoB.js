
// Funcion tradicional
function iniciarTrote(distanciaKm, tiempoMin, ritmoMinKm) {
  return "Has trotado " + distanciaKm + " km en " + tiempoMin + " minutos, a un ritmo de " + ritmoMinKm + " min/km.";
}

let mensaje = iniciarTrote(5, 30, 6);
console.log(mensaje);

// Funcion flecha
const iniciaraElTrote = (distanciaKm, tiempoMin, ritmoMinKm) => 
  "Has trotado " + distanciaKm + " km en " + tiempoMin + " minutos, a un ritmo de " + ritmoMinKm + " min/km.";
let msj = iniciaraElTrote(10, 47, 4.7);
console.log(msj);