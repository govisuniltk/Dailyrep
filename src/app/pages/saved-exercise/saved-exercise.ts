import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-saved-exercise',
  imports: [RouterLink],
  templateUrl: './saved-exercise.html',
  styleUrl: './saved-exercise.css'
})
export class SavedExercise {

    // create a property to store array of saved exercises
    allExercises: any[] = [];
    // api service dependency injection
    constructor(private api:Api){}
    // call the function to get saved exercises on ngOnInit
    ngOnInit(){
    this.getAllSavedExercises()
    } 

    // define functions to call api and get saved exercises
    getAllSavedExercises(){
    this.api.getUserSavedExerciseAPI().subscribe((res:any)=>{
      this.allExercises = res
      console.log(this.allExercises);
    })
    }

    removeSaveExercise(id:string){
      this.api.deleteSavedExerciseAPI(id).subscribe((res:any)=>{
        this.getAllSavedExercises()
      })
    }
}
