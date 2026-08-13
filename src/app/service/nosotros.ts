import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NosotrosService {

  obtenerInformacion() {
    return {
      
      mision: `Brindar productos tecnológicos de calidad y un servicio eficiente,
      ofreciendo soluciones que satisfagan las necesidades de nuestros clientes
      con responsabilidad, compromiso y confianza.`,

      vision: `Ser una empresa reconocida por la calidad de nuestros productos y por
      la excelente atención al cliente, convirtiéndonos en una de las principales
      tiendas de tecnología del país.`,

    };
  }
}