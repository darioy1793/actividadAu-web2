import { Component, inject } from '@angular/core';
import { NosotrosService } from '../service/nosotros';
import { Pducto } from '../service/pducto';

@Component({
  selector: 'app-inicio',
  imports: [],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  private nosotrosService = inject(NosotrosService);
  

  informacion = this.nosotrosService.obtenerInformacion();
  
}
