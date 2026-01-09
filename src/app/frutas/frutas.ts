import { Component, ChangeDetectorRef } from '@angular/core';
import { Service, Fruta } from '../servicio/service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-frutas',
  imports: [CommonModule],
  templateUrl: './frutas.html',
  styleUrl: './frutas.css',
})
export class Frutas {

  frutas: Fruta[] = [];

  constructor(private servicio : Service, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
  this.servicio.getFrutas().subscribe({    // Carga los datos que le manda la API
    next: (data: any) => {
      this.frutas = data.data ?? data; // usa data.data si existe, si no usa data directamente
      this.cdr.detectChanges(); // 👈 fuerza actualización de la vista
    },
    error: () => {
      this.cdr.detectChanges(); // 👈 fuerza actualización de la vista
    }
  });
}

}
