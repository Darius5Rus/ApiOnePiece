import { Component, ChangeDetectorRef } from '@angular/core';
import { Service, Arco, SagaDetalle } from '../servicio/service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-arcos',
  imports: [CommonModule],
  templateUrl: './arcos.html',
  styleUrl: './arcos.css',
})
export class Arcos {

arcos: Arco[] = [];

  constructor(private servicio : Service, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
  this.servicio.getArcos().subscribe({    // Carga los datos que le manda la API
    next: (data: any) => {
      this.arcos = data.data ?? data; // usa data.data si existe, si no usa data directamente
      this.cdr.detectChanges(); // 👈 fuerza actualización de la vista
    },
    error: () => {
      this.cdr.detectChanges(); // 👈 fuerza actualización de la vista
    }
  });
}
}
