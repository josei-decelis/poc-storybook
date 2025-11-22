import { Component } from '@angular/core';
import { ContadorComponent } from './components/contador/contador.component';
import { ListasComponent } from './components/listas/listas.component';
import { MensajesComponent } from './components/mensajes/mensajes.component';
import { ContadorHijo } from './Ejercicios/comunicacion-padre-hijo/contador-hijo';
import { PadreComponent } from './Ejercicios/comunicacion-padre-hijo/padre';
import { FormularioComponent } from './components/formulario/formulario.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ContadorComponent,ListasComponent, MensajesComponent,ContadorHijo, PadreComponent,FormularioComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'angular-storybook';
}
