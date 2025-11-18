import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
interface Usuario {
  nombre: string;
  edad: number;
}

@Component({
  selector: 'app-listas',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './listas.component.html',
  styleUrl: './listas.component.scss'
})
export class ListasComponent {

  usuarios = signal<Usuario[]>([
  { nombre: 'Ana', edad: 24 },
  { nombre: 'Luis', edad: 31 },
  { nombre: 'Carla', edad: 28 },
  { nombre: 'Javier', edad: 35 },
  { nombre: 'María', edad: 22 },
  { nombre: 'Pedro', edad: 29 },
  { nombre: 'Sofía', edad: 27 },
  { nombre: 'Andrés', edad: 33 },
  { nombre: 'Valentina', edad: 26 },
  { nombre: 'Camilo', edad: 32 },
  { nombre: 'Fernanda', edad: 30 },
  { nombre: 'Tomás', edad: 25 },
  { nombre: 'Beatriz', edad: 34 },
  { nombre: 'Felipe', edad: 28 },
  { nombre: 'Daniela', edad: 23 },
  { nombre: 'Ignacio', edad: 37 },
  { nombre: 'Isabel', edad: 29 },
  { nombre: 'Rodrigo', edad: 36 },
  { nombre: 'Paula', edad: 27 },
  { nombre: 'Sebastián', edad: 31 },
  { nombre: 'Constanza', edad: 24 },
  { nombre: 'Matías', edad: 33 },
  { nombre: 'Camila', edad: 28 },
  { nombre: 'Rubén', edad: 40 },
  { nombre: 'Josefa', edad: 26 },
  { nombre: 'Cristóbal', edad: 35 },
  { nombre: 'Cecilia', edad: 32 },
  { nombre: 'Benjamín', edad: 21 },
  { nombre: 'Francisca', edad: 30 },
  { nombre: 'Héctor', edad: 38 },
  { nombre: 'Rocío', edad: 25 },
  { nombre: 'Mauricio', edad: 34 },
  { nombre: 'Antonia', edad: 22 },
  { nombre: 'Gonzalo', edad: 39 },
  { nombre: 'Pablo', edad: 28 },
  { nombre: 'Julieta', edad: 23 },
  { nombre: 'Diego', edad: 29 },
  { nombre: 'Elisa', edad: 27 },
  { nombre: 'Trinidad', edad: 26 }
]);

  filtro = signal('')

  limpiarLista() {
    this.usuarios.set([])
  }

  actualizarFiltro(valor: any) {
    this.filtro.set(valor)
  }

  usuariosFiltrados = computed(() => {
  const term = this.filtro().toLowerCase().trim(); // 1 sola lectura
  if (!term) return this.usuarios();               // caso sin filtro explícito
  return this.usuarios().filter(u =>
    u.nombre.toLowerCase().includes(term)
  );
});
}
