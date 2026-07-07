import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import {Router, RouterLink } from'@angular/router'; 
import { AuthService } from '../auth.service';

import { MatCardModule } from '@angular/material/card'
import { MatFormFieldModule } from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatCardModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule, 
    MatIconModule, 
    MatProgressSpinnerModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  registerForm: FormGroup;
  mensajeError ='';
  cargando = false;


  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ){
    this.registerForm = this.fb.group({
      documento: ['', [Validators.required, Validators.minLength(6),Validators.pattern('^[0-9]{6,}$')]],
      nombre: ['', [Validators.required, Validators.minLength(4)]],
      apellido: ['', [Validators.required, Validators.minLength(4)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [
        Validators.required, 
        Validators.minLength(10),
        Validators.maxLength(10),
        Validators.pattern('[0-9]{10,10}$')]],
      direccion: ['',[Validators.required]],
      password: ['', [
        Validators.required, 
        Validators.minLength(8), 
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.,#$!%*?&])[A-Za-z\d@.,#$!%*?&]{8,}$/)]],
      confirmPassword: ['', [Validators.required]],
    },{
      validators: this.passwordsIgualesValidator
    });

  }

  passwordsIgualesValidator(form: AbstractControl): ValidationErrors  | null {
    const password = form.get('password')?.value;
    const confirmar = form.get('confirmPassword')?.value;
    
    return password === confirmar ? null : {passwordNoCoinciden: true};
  }

  onSubmit(): void{
    if(this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    this.cargando = true;
    this.mensajeError='';

    const {documento, nombre, apellido, email,password, telefono, direccion} = this.registerForm.value;
    
    this.authService.register({documento, nombre, apellido, email, password, telefono, direccion}).subscribe({
      next: (response) => {
        this.cargando = false;
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.cargando = false;
        this.mensajeError = 'No se pudo registrar. El correo ya podría estar en uso.';
      }
    });
  }
  
}
