import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';


export interface LoginRequest{
    email: string;
    password: string;
}
export interface RegisterRequest{
    nombre: string;
    apellido: string;
    telefono: string;
    documento: string;
    direccion: string;
    email: string;
    password: string;
}

export interface AuthResponse{
    token: string;
    user:{
        id: number;
        nombre: string;
        apellido: string;
        telefono: string;
        documento: string;
        direccion: string;
        email: string;
        password: string;
    }
}
@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl= 'http://localhost:5000/api/auth'

    private autenticadoSubject = new BehaviorSubject<boolean>(this.hayTokenGuardado());
    public autenticado$: Observable <boolean> = this.autenticadoSubject.asObservable();

    constructor(private http: HttpClient){}

    login(credentials: LoginRequest): Observable<AuthResponse> {
      return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
        tap((response)=>{
            this.guardarToken(response.token);
            this.autenticadoSubject.next(true);
        })
      );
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
        this.autenticadoSubject.next(false); 
    }
    estaLogueado(): boolean{
        return !!this.obtenerToken();
    }
    private hayTokenGuardado(): boolean {
    return !!this.obtenerToken();
  }

}