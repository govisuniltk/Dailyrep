import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../../services/api';

@Component({
  selector: 'app-register',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  registerForm:FormGroup
  showPassword:boolean=false;

  constructor(private fb:FormBuilder,private api:Api,private router:Router){
    this.registerForm=this.fb.group({
      username:["",[Validators.required, Validators.pattern('[a-zA-Z0-9 ]*')]],
      email:["", [Validators.required, Validators.email]],
      password:["", [Validators.required, Validators.minLength(6), Validators.pattern('[a-zA-Z0-9]*')]],
    })
}
        register(){
          if(this.registerForm.valid){
            const username=this.registerForm.value.username;
            const email=this.registerForm.value.email;
            const password=this.registerForm.value.password;
            console.log(username,email,password);
            // api call
            this.api.addRegisterAPI({username,email,password}).subscribe({
              next:(res:any)=>{
                alert(`Welcome ${res.username},Please Login to Explore!`);
                 this.router.navigateByUrl('/login')
                 this.registerForm.reset();
              },
              error:(reason:any)=>{
                alert(reason.error);
                this.registerForm.reset();
              }
            });
           
            
          }else{
            alert("Invalid Input!");
            
          }
        }

        togglePasswordVisibility(){
          this.showPassword=!this.showPassword;
        }
}
