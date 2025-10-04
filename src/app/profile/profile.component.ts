import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [HeaderComponent, FooterComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {

  constructor(private api:ApiService){}

  downloadedList:any=[]

  imageUrl = 'https://www.shareicon.net/data/512x512/2016/09/15/829472_man_512x512.png'

  ngOnInit(): void {
    this.api.getDownloadRecipe().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.downloadedList=res
        
      },
      error:(err:any)=>{
        console.log(err);
        
      }
    })
  }
  getFileName(event:any){
    console.log(event.target.files[0]); // file
    const uploadFile = event.target.files[0]
    let fr = new FileReader()
    fr.readAsDataURL(uploadFile)
    fr.onload=(event:any)=>{
      console.log(event.target.result); // image url
      this.imageUrl = event.target.result
      
    }
  }

  userProfileUpdate(){
    this.api.updateUser({profilePic:this.imageUrl}).subscribe({
      next:(res:any)=>{
        console.log(res);
        sessionStorage.setItem("user",JSON.stringify(res))
        alert("Profile image Uploded")
        
      },
      error:(err:any)=>{
        console.log(err);
        
      }
    })
  }

}
