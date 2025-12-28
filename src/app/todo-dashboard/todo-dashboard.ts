import { Component, inject, OnInit } from '@angular/core';
import { CRUDTodo, Todo } from './crud-todo';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-todo-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-dashboard.html',
  styleUrls: ['./todo-dashboard.css'] // corrected
})
export class TodoDashboard implements OnInit {

  userName = '';
  userId = '';
  newTodo = '';
  todos: Todo[] = [];
  todoService = inject(CRUDTodo);
  route = inject(ActivatedRoute)

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.userName = params.get('name') || '';
      this.userId = params.get('userId') || '';
    });
    console.log(this.userId);
    console.log(this.userName);

    this.loadTodos(); // load todos for this user
  }

  loadTodos() {
    if (!this.userId) return;
    this.todoService.getTodos(this.userId).subscribe(todos => {
      this.todos = todos;
      console.log('Loaded todos:', this.todos);
    });
  }

  addTodo() {
    if (!this.newTodo.trim()) return;

    const todo: Todo = {
      userId: this.userId,
      title: this.newTodo.trim(),
      completed: false
    };

    this.todoService.addTodo(todo).subscribe(t => {
      this.todos.push(t);
      this.newTodo = '';
    });
  }

  toggleTodo(todo: Todo) {
    const updated = { ...todo, completed: !todo.completed };
   
    this.todoService.updateTodo(updated).subscribe(() => {
       debugger
      console.log('Before toggle:', this.todos);
      this.todos = this.todos.map(t =>
        t.id === updated.id ? updated : t
      );
    });
  }


  deleteTodo(todo: Todo) {
    this.todoService.deleteTodo(todo.id!).subscribe(() => {
      this.todos = this.todos.filter(t => t.id !== todo.id);
    });
  }

  editTodo(todo: Todo) {
    const updatedTitle = prompt('Edit Todo', todo.title);
    if (updatedTitle !== null && updatedTitle.trim() !== '') {
      todo.title = updatedTitle.trim();
      this.todoService.updateTodo(todo).subscribe();
    }
  }
  
  get completionPercent(): number {
  if (!this.todos.length) return 0;
  const done = this.todos.filter(t => t.completed).length;
  return Math.round((done / this.todos.length) * 100);
}

 

}
