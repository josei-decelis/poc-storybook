import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-contador',
  standalone: true,
  imports: [],
  templateUrl: './contador.component.html',
  styleUrl: './contador.component.scss'
})
export class ContadorComponent {
  count = signal(0);

  increment() {
    this.count.update(v => v + 1)
  }
  decrement() {
    this.count.update(v => v - 1)
  }
  resetCount() {
    this.count.set(0)
  }
}
