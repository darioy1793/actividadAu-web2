import { CanMatchFn } from '@angular/router';

export const matchGuard: CanMatchFn = (route, segments) => {

  const isValiado = localStorage.getItem('token2') !== null;
  
  return isValiado;
};
