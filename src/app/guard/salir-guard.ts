import { CanDeactivateFn } from '@angular/router';
import { Contacto } from '../contacto/contacto';

export const salirGuard: CanDeactivateFn<Contacto> = (
  component, 
  currentRoute, 
  currentState, 
  nextState) => {

    if(component.nosPermiteSalir()){
      return confirm('Estas seguro que quieres sair de la pagina')}

  return true;
};
