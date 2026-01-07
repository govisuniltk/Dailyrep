import { Component } from '@angular/core';
import { Api, } from '../../services/api';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  
  allExercises:any=[]

  ngOnInit(){
    this.getAllExercises()
  }

  constructor(private api: Api){}

  getAllExercises(){
    this.api.getAllExercisesAPI().subscribe((res:any)=>{
      this.allExercises = res.slice(0,6)
      console.log(this.allExercises);
      
    })
  }
}
