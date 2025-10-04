import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // getAllUsers() {
  //   throw new Error('Method not implemented.');
  // }


  serverUrl = 'http://localhost:3000'

  constructor(private http: HttpClient) { }

  registerAPI(reqBody: any) {
    return this.http.post(`${this.serverUrl}/api/register`, reqBody)
  }

  loginAPI(reqBody: any) {
    return this.http.post(`${this.serverUrl}/api/login`, reqBody)
  }

  addTestimony(reqBody: any) {
    return this.http.post(`${this.serverUrl}/api/addTestimony`, reqBody)
  }

  getTestimony() {
    return this.http.get(`${this.serverUrl}/api/getTestimony`)
  }

  getAllRecipes() {
    return this.http.get(`${this.serverUrl}/api/allRecipes`)
  }

  //append token to the header 

  
     appendToken(){
    let headers= new HttpHeaders()
    let token= sessionStorage.getItem("token")
    if(token){
      headers=headers.append("Authorization",`Bearer ${token}`)
    }
    return {headers}
  }


   getARecipes(id:any) {
    return this.http.get(`${this.serverUrl}/api/getARecipe/${id}`,this.appendToken())
  }

  getRelatedRecipe(cuisine:any){
  return  this.http.get(`${this.serverUrl}/api/getRelatedRecipes?cuisine=${cuisine}`,this.appendToken())
}

addSavedRecipe(recipeId:string,reqBody:any){
  return this.http.post(`${this.serverUrl}/api/addSavedRecipe/${recipeId}`,reqBody,this.appendToken())
}

getSavedRecipe(){
  return this.http.get(`${this.serverUrl}/api/getSavedRecipe`,this.appendToken())
}

deleteSavedRecipe(recipeId:string){
  return this.http.delete(`${this.serverUrl}/api/deleteSavedRecipe/${recipeId}`,this.appendToken())
}

downloadRecipe(recipeId:string,reqBody:any){
  return this.http.post(`${this.serverUrl}/api/downloadRecipe/${recipeId}`,reqBody,this.appendToken())
}
  

getDownloadRecipe(){
  return this.http.get(`${this.serverUrl}/api/getDownloadRecipe`,this.appendToken())
}
  
updateUser(reqBody:any){
  return this.http.post(`${this.serverUrl}/api/userProfile`,reqBody,this.appendToken())
}
  
  getAllUsers(){
   return this.http.get(`${this.serverUrl}/api/getAllusers`,this.appendToken())
  }

  addRecipe(reqBody:any){
    return this.http.post(`${this.serverUrl}/api/admin/addRecipe`,reqBody,this.appendToken())
  }

    updateRecipe(recipeId:string,reqBody:any){
    return this.http.put(`${this.serverUrl}/api/admin/updateRecipe/${recipeId}`,this.appendToken())
  }

  
    deleteRecipe(recipeId:string){
    return this.http.delete(`${this.serverUrl}/api/admin/deleteRecipe/${recipeId}`,this.appendToken())
  }



}
 