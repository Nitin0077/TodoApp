import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
 apiUrl = 'http://localhost:3000/users';



  constructor(private http:HttpClient) {}
  
    
    registerUser(user:{
      name:string,
      email:string,
      password:string,
    }):Observable<any>{
      return this.http.post<any>(this.apiUrl,user);
    }

    getUserDetails(email:string):Observable<any>{
      return this.http.get<any[]>(`${this.apiUrl}?email=${email}`);
    }
    

    login(credentials: {email:string; password:string}): Observable<any> {
    return this.http.get<any[]>(
      `${this.apiUrl}?email=${credentials.email}&password=${credentials.password}`
    );
  }
}