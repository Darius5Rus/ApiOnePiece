import { Component, ChangeDetectorRef } from '@angular/core';
import { Service, CharacterCaptain, Crew, Barco } from '../servicio/service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-barcos',
  imports: [CommonModule],
  templateUrl: './barcos.html',
  styleUrl: './barcos.css',
})
export class Barcos {

barcos: Barco[] = [];
    
    constructor(private servicio : Service, private cdr: ChangeDetectorRef) {}
    
ngOnInit() {
  this.servicio.getBarcos().subscribe({    // Carga los datos que le manda la API
    next: (data: any) => {
      this.barcos = data.data ?? data; // usa data.data si existe, si no usa data directamente
      this.cdr.detectChanges(); // 👈 fuerza actualización de la vista
    },
    error: () => {
      this.cdr.detectChanges(); // 👈 fuerza actualización de la vista
    }
  });
}

}
