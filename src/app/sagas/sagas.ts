import { Component, ChangeDetectorRef } from '@angular/core';
import { Service, Saga } from '../servicio/service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-sagas',
  imports: [CommonModule],
  templateUrl: './sagas.html',
  styleUrl: './sagas.css',
})
export class Sagas {

    sagas: Saga[] = [];
    
    constructor(private servicio : Service, private cdr: ChangeDetectorRef) {}
ngOnInit() {
  this.servicio.getSagas().subscribe({    // Carga los datos que le manda la API
    next: (data: any) => {
      this.sagas = data.data ?? data; // usa data.data si existe, si no usa data directamente
      this.cdr.detectChanges(); // 👈 fuerza actualización de la vista
    },
    error: () => {
      this.cdr.detectChanges(); // 👈 fuerza actualización de la vista
    }
  });
}
}
