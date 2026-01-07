import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [CommonModule,RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {

  profileImage:string='uploadprofile.png'

  allUserDownloadList:any=[];

  constructor(private router:Router ,private api:Api){}

  ngOnInit(){
    this.getUserDownloads();

    const user = JSON.parse(sessionStorage.getItem("user") || "")
    if(user.profilePic){
      this.profileImage = user.profilePic;
    }
  }

  goToSavedExercises(){
    this.router.navigateByUrl('/saved-exercise');
}

  getUserDownloads(){
    this.api.getUserDownloadedExerciseAPI().subscribe((res:any)=>{
      this.allUserDownloadList = res
      console.log(this.allUserDownloadList);
      
    })
  }

  getFile(event:any){
    let uploadFile = event.target.files[0];
    // convert the file to style styleUrl
    let fr = new FileReader()
    fr.readAsDataURL(uploadFile)
    fr.onload = (event:any)=>{
      console.log(event.target.result);
      this.profileImage = event.target.result;
      
    }
  }

  updateProfile(){
    this.api.editUserAPI({profilePic:this.profileImage}).subscribe((res:any)=>{
      sessionStorage.setItem("user",JSON.stringify(res))
      this.profileImage = res.profilePic;
      alert("Profile Updated Successfully")
    })
  }

}
