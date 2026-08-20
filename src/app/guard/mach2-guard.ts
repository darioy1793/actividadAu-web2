import { CanMatchFn } from '@angular/router';

export const mach2Guard: CanMatchFn = (route, segments) => {
  
  const isValiado = localStorage.getItem('token3') !== null;
  
  return isValiado;
};
