//sección 3
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CifrarService {

// Frecuencias relativas promedio de las letras en español
  private frecuenciasEspanol: { [key: string]: number } = {
    'A': 12.53, 'B': 1.42, 'C': 4.68, 'D': 5.86, 'E': 13.68, 'F': 0.69, 'G': 1.01, 'H': 0.70, 'I': 6.25, 'J': 0.44,
    'K': 0.02, 'L': 4.97, 'M': 3.15, 'N': 6.71, 'Ñ': 0.31, 'O': 8.68, 'P': 2.51, 'Q': 0.88, 'R': 6.87, 'S': 7.98,
    'T': 4.63, 'U': 3.93, 'V': 0.90, 'W': 0.01, 'X': 0.22, 'Y': 0.90, 'Z': 0.52
  };

  //sección 3.1
  procesar1(mensaje: string, alfabeto: string, desplazamiento: number, cifrar: boolean): string {
    const L = alfabeto.length;
    const shift = cifrar ? desplazamiento : -desplazamiento;

    return mensaje.split('').map(char => {
      const index = alfabeto.indexOf(char);
      if (index === -1) return char;

      let nuevoIndex = (index + shift) % L;
      if (nuevoIndex < 0) nuevoIndex += L;

      return alfabeto[nuevoIndex];
    }).join('');
  }

  // Detecta el desplazamiento automáticamente probando todas las opciones y evaluando la frecuencia en español
  descifrarCesarAutomatico(mensajeCifrado: string, alfabeto: string): { mensaje: string, desplazamientoDetectado: number } {
    const L = alfabeto.length;
    let mejorPuntuacion = -Infinity;
    let mejorDesplazamiento = 0;
    let mejorMensaje = '';

    for (let shift = 0; shift < L; shift++) {
      // Intentar descifrar con el desplazamiento actual
      const intento = this.procesar1(mensajeCifrado, alfabeto, shift, false);

      // Calcular la puntuación del texto resultante
      let puntuacion = 0;
      for (const char of intento) {
        const upperChar = char.toUpperCase();
        if (this.frecuenciasEspanol[upperChar]) {
          puntuacion += this.frecuenciasEspanol[upperChar];
        }
      }

      // Guardar el resultado si tiene la puntuación más alta (más parecido al español real)
      if (puntuacion > mejorPuntuacion) {
        mejorPuntuacion = puntuacion;
        mejorDesplazamiento = shift;
        mejorMensaje = intento;
      }
    }

    return {
      mensaje: mejorMensaje,
      desplazamientoDetectado: mejorDesplazamiento
    };
  }

  //sección 3.2
  procesar2(mensaje: string, alfabeto: string): string {
    const L = alfabeto.length;
    return mensaje.split('').map(char => {
      const index = alfabeto.indexOf(char);
      if (index === -1) return char;
      return alfabeto[(L - 1) - index];
    }).join('');
  }

}
