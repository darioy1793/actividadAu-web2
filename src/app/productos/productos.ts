import { Component,inject,Inject } from '@angular/core';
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

  productos:any[]=[];

  ngOnInit(){
    this.productosService.obtenerProductos().subscribe(data =>{
      this.productos=data
    });
  }
  

}
