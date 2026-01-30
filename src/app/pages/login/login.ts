import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
    
   constructor(private route:Router){}
     email: string =""
     password: any = ""
   user:any={ }

  Login(){
    this.user = JSON.parse(sessionStorage.getItem("userDetails") || '')
        if(this.email === this.user.email){
          if(this.password === this.user.password){
              alert("Login successfull")
               setTimeout(()=>{
        this.route.navigateByUrl("emicalculator")
        },1000)
              
          }
          else{
            alert("Password mismatch")
          }
        }
        else{
          alert("invalid User")
        }    
    
    
  }

}
