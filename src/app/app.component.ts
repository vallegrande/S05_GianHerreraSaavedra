import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Tarea {
  nombre: string;
  completada: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  nuevaTarea: string = '';

  tareas: Tarea[] = [
    { nombre: 'frutas', completada: false },
    { nombre: 'verduras', completada: false },
    { nombre: 'Lavar ropa', completada: false }
  ];

  agregarTarea(): void {
    const texto = this.nuevaTarea.trim();

    if (texto !== '') {
      this.tareas.push({
        nombre: texto,
        completada: false
      });
      this.nuevaTarea = '';
    }
  }

  eliminarTarea(index: number): void {
    this.tareas.splice(index, 1);
  }

  get totalTareas(): number {
    return this.tareas.length;
  }

  get tareasCompletadas(): number {
    return this.tareas.filter(t => t.completada).length;
  }
}