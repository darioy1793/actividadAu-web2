import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  private user = 'admin';
  private contra = '123456';

  entrar( usuario: string, contraseña: string): boolean{
    if(usuario === this.user && contraseña === this.contra){
      localStorage.setItem('token',usuario);
      return true;
    }else{
      return false;
    }
  }
  logout(){
    return localStorage.removeItem('token');
  }
  estalogueado():boolean{
    return localStorage.getItem('token')!== null;
  }
  
}
