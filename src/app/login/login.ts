import { Component, inject, signal } from '@angular/core';
import { Auth } from '../service/auth';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private fb = inject(FormBuilder);
  private auth = inject(Auth);
  private route = inject(Router);

  errorLogin = signal(false);

  formularioLogin = this.fb.group({
    usuario: ['',Validators.required],
    contraseña: ['',Validators.required]
  })

  ingresar(){
    if(this.formularioLogin.valid){
      const user = this.formularioLogin.value.usuario;
      const contra = this.formularioLogin.value.contraseña;

      const exito = this.auth.entrar(user!, contra!);
      if(exito){
        this.route.navigate(['Productos']);
      }else{
        this.errorLogin.set(true);
      }
    }
  }
}
