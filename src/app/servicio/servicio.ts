import { Component, inject } from '@angular/core';
import { NosotrosService } from '../service/nosotros';

@Component({
  selector: 'app-servicio',
  imports: [],
  templateUrl: './servicio.html',
  styleUrl: './servicio.css',
})
export class Servicio {

  
    private nosotrosService = inject(NosotrosService);

  informacion = this.nosotrosService.obtenerInformacion();

}
