import { Component, ChangeDetectorRef} from '@angular/core';
import { Service, Capitulo } from '../servicio/service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-capitulos',
  imports: [CommonModule],
  templateUrl: './capitulos.html',
  styleUrl: './capitulos.css',
})
export class Capitulos {

    capitulos: Capitulo[] = [];

  constructor(private servicio : Service, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
  this.servicio.getCapitulos().subscribe({    // Carga los datos que le manda la API
    next: (data: any) => {
      this.capitulos = data.data ?? data; // usa data.data si existe, si no usa data directamente
      this.cdr.detectChanges(); // 👈 fuerza actualización de la vista
    },
    error: () => {
      this.cdr.detectChanges(); // 👈 fuerza actualización de la vista
    }
  });
}

}
