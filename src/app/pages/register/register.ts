import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  constructor(private route:Router){}

  user:any ={
    username:"",
    email:"",
    password:"",
  }

  register(){
    if(this.user.username && this.user.email && this.user.password){
       alert("user Registration succesfull!")

       sessionStorage.setItem(
        ("userDetails"),JSON.stringify(this.user))

        setTimeout(()=>{
        this.route.navigateByUrl("login")
        },1000)

    }
    else{
      alert("Please enter all fields")
    }
  }


}
