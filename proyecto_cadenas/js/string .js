/**
 * función para reemplazar una cadena dentro de otra
 */
function reemplazarCadena(cadenaVieja, cadenaNueva, cadenaCompleta) {

  for (let i = 0; i < cadenaCompleta.length; i++) {

    if (cadenaCompleta.substring(i, i + cadenaVieja.length) === cadenaVieja) {

      cadenaCompleta =
        cadenaCompleta.substring(0, i) +
        cadenaNueva +
        cadenaCompleta.substring(
          i + cadenaVieja.length,
          cadenaCompleta.length
        );
    }
  }

  return cadenaCompleta;
}

/**
 * llamada de ejemplo
 * Aquí la palabra "oreo" SÍ está en la cadena
 */
let resultado = reemplazarCadena("oreo", "Web", "Me gusta comer oreo con leche");
window.alert(resultado);
