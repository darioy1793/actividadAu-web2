import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';

export const childGuard: CanActivateChildFn = (childRoute, state) => {

  const isValido = localStorage.getItem('user') !== null;
  const router = inject(Router);

  if(isValido){
    return true;

  }else{
    router.navigate(['']);
    return false
  }


};
