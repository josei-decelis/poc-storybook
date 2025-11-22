import { Component, ViewChild } from '@angular/core';
import { ContadorHijo } from './contador-hijo';

@Component({
  selector: 'padre',
  standalone: true,
  imports: [ContadorHijo],
  template: `
    <h2>Valor recibido del hijo: {{ valorRecibido }}</h2>
    <button (click)="incrementarDesdePadre()">
      Incrementar desde el padre
    </button>
    <hr />
    <hijo (valorCambiado)="actualizarValor($event)"></hijo>
    <hr />
  `,
})
export class PadreComponent {
  valorRecibido = 0;
  @ViewChild(ContadorHijo)
  hijo!: ContadorHijo;

  actualizarValor(nuevoValor: number) {
    this.valorRecibido = nuevoValor;
  }
  incrementarDesdePadre() {
    this.hijo.incrementar()
  }
}
