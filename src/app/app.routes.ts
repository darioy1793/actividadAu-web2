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



export const routes: Routes = [
    {path:'',component: Inicio},
    {path:'Servicio',component: Servicio},
    {path:'Productos',component: Productos, canActivate:[authGuard]},
    {path:'Contacto',component: Contacto, canDeactivate:[salirGuard]},
    {path: 'admin',
        canActivateChild:[childGuard],
        children:[
            {path:'admin-usuarios', component: AdministradorUsuarios},
            {path:'admin-cuentas', component: AdministradorCuentas}
        ]
    },
    {path:'**',component: Inicio}
    

];
