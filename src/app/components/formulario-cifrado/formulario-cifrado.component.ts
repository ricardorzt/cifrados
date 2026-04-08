//Sección 1
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CifrarService } from '../../service/cifrar.service';

@Component({
  selector: 'app-formulario-cifrado',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario-cifrado.component.html',
  styleUrl: './formulario-cifrado.component.css',
})
export class FormularioCifradoComponent {

  form: FormGroup;
  resultado: string = '';
  desplazamientoDetectado: number | null = null;

  //sección 1.1
  constructor(private fb: FormBuilder, private service: CifrarService) {
    this.form = this.fb.group({
      modulo: ['CESAR', Validators.required],
      operacion: ['CIFRAR', Validators.required],
      alfabeto: ['abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', Validators.required],
      desplazamiento: [3, [Validators.min(1), Validators.pattern('^[0-9]*$')]],
      deteccionAutomatica: [true],
      mensaje: ['', Validators.required]
    });
  }

  //sección 1.2
  ejecutar() {
    const { modulo, operacion, alfabeto, desplazamiento, mensaje, deteccionAutomatica } = this.form.value;
    const esCifrado = operacion === 'CIFRAR';

    /*
    if (modulo === 'CESAR') {
      this.resultado = this.service.procesar1(mensaje, alfabeto, desplazamiento, esCifrado);
    } else {
      this.resultado = this.service.procesar2(mensaje, alfabeto);
    }*/


      if (modulo === 'CESAR') {
      if (!esCifrado) {
        if (deteccionAutomatica) {
          // Descifrado automático
          const resultadoAuto = this.service.descifrarCesarAutomatico(mensaje, alfabeto);
          this.resultado = resultadoAuto.mensaje;
          this.desplazamientoDetectado = resultadoAuto.desplazamientoDetectado;
        } else {
          // Descifrado manual usando el valor del input
          this.resultado = this.service.procesar1(mensaje, alfabeto, desplazamiento, false);
        }
      } else {
        // Cifrado normal
        this.resultado = this.service.procesar1(mensaje, alfabeto, desplazamiento, true);
      }
    } else {
      // Cifrado/Descifrado Atbash
      this.resultado = this.service.procesar2(mensaje, alfabeto);
    }
  
  }
}
