import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Contacto } from './contacto/contacto';
import { Servicio } from './servicio/servicio';
import { Productos } from './productos/productos';

//improttar el guardian
import { authGuard } from './guard/auth-guard';
import { salirGuard } from './guard/salir-guard';

import { AdministradorCuentas } from './administrador-cuentas/administrador-cuentas';
import { AdministradorUsuarios } from './administrador-usuarios/administrador-usuarios';
import { childGuard } from './guard/child-guard';
import { Pag1 } from './pag1/pag1';
import { Pag2 } from './pag2/pag2';
import { matchGuard } from './guard/match-guard';
import { Login } from './login/login';
import { mach2Guard } from './guard/mach2-guard';
import { HomePrueba } from './home-prueba/home-prueba';



export const routes: Routes = [
    {path:'',component: Inicio},
    {path:'Servicio',component: Servicio},
    {path:'Productos',component: Productos, canActivate:[authGuard]},
    {path:'Contacto',component: Contacto, canDeactivate:[salirGuard]},
    
    {path:'Login',component:Login},
    {path:'HomePrueba',component:HomePrueba},
    {path: 'admin',
        canActivateChild:[childGuard],
        children:[
            {path:'admin-usuarios', component: AdministradorUsuarios},
            {path:'admin-cuentas', component: AdministradorCuentas}
        ]
    },

    {path:'Home',component:Pag1, canMatch: [matchGuard]},
    {path:'Home',component:Pag2, canMatch: [mach2Guard]},
    {path:'Home',component:HomePrueba},

    {path:'**',component: Inicio}
    

];
