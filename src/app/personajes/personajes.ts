import { Component, ChangeDetectorRef } from '@angular/core';
import { Service, Personaje } from '../servicio/service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-personajes',
  imports: [CommonModule],
  templateUrl: './personajes.html',
  styleUrl: './personajes.css',
})
export class Personajes {

      personajes: Personaje[] = [];

  constructor(private servicio : Service, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
  this.servicio.getPersonajes().subscribe({    // Carga los datos que le manda la API
    next: (data: any) => {
      this.personajes = data.data ?? data; // usa data.data si existe, si no usa data directamente
      this.cdr.detectChanges(); // 👈 fuerza actualización de la vista
    },
    error: () => {
      this.cdr.detectChanges(); // 👈 fuerza actualización de la vista
    }
  });
}

}
