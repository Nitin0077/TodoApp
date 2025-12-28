import { CommonModule, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TodoService } from '../todo-service';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink,NgIf],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
  name = '';
  email = '';
  password = '';
  userId = 20;
  userData: any;
  showSuccess = false;

  constructor(private todoService: TodoService) {}

  onRegister(form?: NgForm) {

    const newUser = {
      name: this.name.trim(),
      email: this.email.trim(),
      password: this.password
    };

    this.todoService.getUserDetails(newUser.email).subscribe({
      next:(users)=>{
        if(users && users.length > 0){
          alert('User with this email already exists.');
        } else {
          this.todoService.registerUser(newUser).subscribe({
            next: (response) => {
              this.showSuccess = true;
              form?.resetForm();

              setTimeout(()=>{
                this.showSuccess = false;
              },3000)
            },
            error: (error) => {
              console.error('Error registering user:', error);
              alert('Registration failed. Please try again.');
            }
          });
      }
    }
    })
  
  }
}
