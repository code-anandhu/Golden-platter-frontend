import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { RouterLink } from "@angular/router";
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeaderComponent, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
   constructor(private api:ApiService){}
    recipe:any=[]
  ngOnInit(): void {
    this.getReviews()
  }
  getReviews(){
    try{
    this.api.getTestimony().subscribe((item:any)=>{
      console.log(item);
      this.recipe=item
      
    })
    }
    catch(err){
      console.log("Error" + err);
      
    }
  }
  

   
}
