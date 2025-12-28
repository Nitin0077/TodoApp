import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


export interface Todo {
  id?: number;
  userId: string;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class CRUDTodo {


  apiUrl = 'http://localhost:3000';
  constructor(private http:HttpClient) { }  


  // Get todos for a specific user
  getTodos(email: string): Observable<Todo[]> {
    return this.http.get<Todo[]>(`${this.apiUrl}/todos?userEmail=${email}`);
  }

  // Add a todo
  addTodo(todo: Todo): Observable<Todo> {
    return this.http.post<Todo>(`${this.apiUrl}/todos`, todo);
  }

  // Update a todo
  updateTodo(todo: Todo): Observable<Todo> {
    return this.http.put<Todo>(`${this.apiUrl}/todos/${todo.id}`, todo);
  }

  // Delete a todo
  deleteTodo(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/todos/${id}`);
  }
}


