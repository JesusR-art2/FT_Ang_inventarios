import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface LoginRequest{
    email: string;
    password: string;
}
export interface RegisterRequest{
    nombre: string;
    apellido: string;
    celular: string;
    cedula: string;
    email: string;
    password: string;
}

export interface AuthResponse{
    token: string;
    user:{
        id: number;
        nombre: string;
        apellido: string;
        celular: string;
        cedula: string;
        email: string;
    }
}
@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl= 'http://localhost:5000/api/auth'

    constructor(private http: HttpClient){}

    login(credentials: LoginRequest): Observable<AuthResponse> {
      return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials);  
    }
    register(user: RegisterRequest): Observable<AuthResponse>{
        return this.http.post<AuthResponse>(`${this.apiUrl}/register`, user);
    }
    guardarToken(token: string): void{
        localStorage.setItem('token', token);
    }
    obtenerToken(): string | null{
        return localStorage.getItem('token');
    }
    eliminarToken(): void{
        localStorage.removeItem('token');
    }
    cerrarSesion(): void{
        this.eliminarToken();
    }
    estaLogueado(): boolean{
        return !!this.obtenerToken();
    }

}