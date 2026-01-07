import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../../services/api';

@Component({
  selector: 'app-login',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  loginForm:FormGroup
  constructor(private fb:FormBuilder,private api:Api,private router:Router){
    this.loginForm = this.fb.group({
      email:["",[Validators.required, Validators.email]],
      password:["",[Validators.required, Validators.minLength(6), Validators.pattern('[a-zA-Z0-9]*')]],
    })
  }

  login(){
    if(this.loginForm.valid){
      const email=this.loginForm.value.email;
      const password=this.loginForm.value.password;
      console.log("Sending to backend:", { email, password });
      // api call
      this.api.loginAPI({email,password}).subscribe({
        next:(res:any)=>{
          sessionStorage.setItem('user',JSON.stringify(res.user));
          sessionStorage.setItem('token',res.token);
          this.loginForm.reset();
          if(res.user.role=='user'){
            this.router.navigateByUrl('/');
          
          }else{
            // admin panel
            // redirect admin to admin dashboard
            this.router.navigateByUrl('/admin/dashboard');
          }
        },
        error:(reason:any)=>{ 
          alert(reason.error.message);
        }
      })
    }else{
      alert("Invalid Input!");}
  }

}
