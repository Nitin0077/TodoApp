import { CommonModule } from '@angular/common';
import { Component, inject, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TodoService } from '../todo-service';




@Component({
  selector: 'app-login',
  imports: [CommonModule,RouterLink,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email="";
  password="";
  name="";
  loginService=inject(TodoService);
  route=inject(Router)




  onLogin(){
    const loginData={
      email:this.email,
      password:this.password
    }
    this.loginService.login(loginData).subscribe((res:any)=>{
      if(res && res.length>0){
        this.route.navigate(['/Dashboard',res[0].name,res[0].id]);
      } else{
        alert('Invalid Credentials');
      }
    })

  }
}
