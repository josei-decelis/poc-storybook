import {
  Component,
  EventEmitter,
  Output,
} from '@angular/core';

@Component({
  selector: 'hijo',
  standalone: true,
  imports: [],
  template: `
    <p>Valor componente hijo: {{ valor }}</p>
    <button (click)="incrementar()">Incrementar</button>
    <button (click)="reset()">Reiniciar contador</button>
  `,
})
export class ContadorHijo {
  valor = 0;
  @Output() valorCambiado = new EventEmitter<number>();
  incrementar() {
    this.valor++;
    this.valorCambiado.emit(this.valor);
  }
  reset(){
    if(confirm("¿Seguro que desea reiniciar el contador?")){
      this.valor=0;
      this.valorCambiado.emit(this.valor)
      alert("Contador reiniciado")
    }
  }
}
