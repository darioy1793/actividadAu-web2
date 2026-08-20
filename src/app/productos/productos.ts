import { Component,inject,Inject, signal } from '@angular/core';
import { Pducto } from '../service/pducto';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})

export class Productos {

  private productosService = inject(Pducto);

  productos= signal<any[]>([]);

  ngOnInit(){
    this.productosService.obtenerProductos().subscribe(data =>{
      this.productos.set(data);
      console.log(data);
    });
  }
  

}
