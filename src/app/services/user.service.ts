import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginModel, UserRegister } from '../model/user';

@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private http: HttpClient) { }

  getUsers(){
    return this.http.get('https://api.freeprojectapi.com/api/BusBooking/GetAllUsers');
  }

  registerUser(obj: UserRegister): Observable<UserRegister> {
    return this.http.post<UserRegister>('https://api.freeprojectapi.com/api/BusBooking/CreateNewUser', obj);
  }

  onLogin(obj: LoginModel): Observable<UserRegister> {
    return this.http.post<UserRegister>('https://api.freeprojectapi.com/api/UserApp/login', obj);
  }
}