import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Api {
  // server_Url = 'http://localhost:3000';
  server_Url = 'https://dailyrep-server.onrender.com';

  constructor(private http: HttpClient) { }

  // api.ts
getAllExercisesAPI() {
  // Even if public, appending the token doesn't hurt if the user is logged in
  return this.http.get(`${this.server_Url}/api/allExercises`, this.appendToken());
}

  addReviewAPI(requestBody: any) {
    return this.http.post(`${this.server_Url}/api/addReview`, requestBody)
  }

  addRegisterAPI(requestBody: any) {
    return this.http.post(`${this.server_Url}/api/register`, requestBody)
  }
  loginAPI(requestBody: any) {
    return this.http.post(`${this.server_Url}/api/login`, requestBody)
  }

  appendToken() {
  let headers = new HttpHeaders();
  const token = sessionStorage.getItem('token');
  
  // Log this to your browser console
  console.log("Token from Storage:", token); 

  if (token) {
    headers = headers.append("Authorization", `Bearer ${token}`);
  } else {
    console.error("No token found in sessionStorage!");
  }

  return { headers };
}

  viewExerciseAPI(exerciseId: string) {
    return this.http.get(`${this.server_Url}/api/exercise/${exerciseId}/view`, this.appendToken())
  }

  addTestimonyAPI(requestBody: any) {
    return this.http.post(`${this.server_Url}/api/add-testimony`, requestBody)
  }

  downloadExerciseAPI(exerciseId: string, reqBody: any) {
    return this.http.post(`${this.server_Url}/api/exercise/${exerciseId}/download`, reqBody, this.appendToken())
  }

  saveExerciseAPI(exerciseId: string, reqBody: any) {
    return this.http.post(`${this.server_Url}/api/exercise/${exerciseId}/save`, reqBody, this.appendToken())
  }

  getUserSavedExerciseAPI() {
    return this.http.get(`${this.server_Url}/api/get-save-exercises`, this.appendToken())
  }

  deleteSavedExerciseAPI(id:string){
    return this.http.delete(`${this.server_Url}/api/save-exercises/${id}/remove`, this.appendToken())
    }

  getUserDownloadedExerciseAPI() {
    return this.http.get(`${this.server_Url}/api/user/downloads`, this.appendToken())
  }

  editUserAPI(reqBody:any) {
    return this.http.post(`${this.server_Url}/api/user/edit-profile`,reqBody, this.appendToken())
  }

   getAllUsersAPI() {
    return this.http.get(`${this.server_Url}/api/all-users`, this.appendToken())
  }

  allDownloadListAPI() {
    return this.http.get(`${this.server_Url}/api/download-list`, this.appendToken())
  }

  addExerciseAPI(reqBody:any){
    return this.http.post(`${this.server_Url}/api/add-exercise`,reqBody, this.appendToken())
  }

  deleteExerciseAPI(id: any) {
  return this.http.delete(`${this.server_Url}/api/exercise/${id}/delete`, this.appendToken());
}

  editExerciseAPI(exerciseId: string, reqBody: any) {
    return this.http.put(`${this.server_Url}/api/exercise/${exerciseId}/edit`, reqBody, this.appendToken())
  }

  getAllTestimonyAPI() {
    return this.http.get(`${this.server_Url}/api/all-testimonies`, this.appendToken())
  }

  // Update status (Approved/Rejected)
updateTestimonyStatusAPI(id: string, status: string) {
  // We pass { status } as the body to match the controller req.body
  return this.http.put(`${this.server_Url}/api/testimony/${id}/update-status`, { status }, this.appendToken());
}


}
