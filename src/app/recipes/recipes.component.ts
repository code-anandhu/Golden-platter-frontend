import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { Route, Router, RouterLink } from "@angular/router";
import { FooterComponent } from '../footer/footer.component';
import { ApiService } from '../services/api.service';
import { DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule, ɵInternalFormsSharedModule } from "@angular/forms";
import { SearchPipe } from '../pipes/search.pipe';
import {NgxPaginationModule} from 'ngx-pagination';

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, RouterLink, DatePipe, FormsModule,SearchPipe, NgxPaginationModule],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.css'
})
export class RecipesComponent implements OnInit {

  today:Date=new Date()
    
  allRecipes:any=[] // to hold all recipes
  cuisineType:any=[] // to hold all the cuisine type
 nestedMealType:any=[] // to hold all the meal type 
 singleMealType:any=[] // to hold all the meal type with duplicated values
 updatedMealType:any=[] // updated without duplicate
 dummyArray:any=[] 

 searchKey:string=""

      p: number = 1;

  constructor(private api:ApiService , private route:Router){}
  ngOnInit(): void {
    this.getAllRecipe()
  }
  getAllRecipe(){
    try{
      this.api.getAllRecipes().subscribe((item:any)=>{
        console.log(item); // all recipes
        this.allRecipes=item
        this.dummyArray=item

     // cuisine filter 
     this.allRecipes.forEach((item:any)=>{
      !this.cuisineType.includes(item.cuisine) && this.cuisineType.push(item.cuisine)
     })

     console.log(this.cuisineType);
     
     // nested meal type filter 
     this.nestedMealType=this.allRecipes.map((item:any)=>item.mealType)
     console.log(this.nestedMealType); // nested meal type 
     console.log(this.nestedMealType.flat()); //  single array without duplicate value 
     this.singleMealType=this.nestedMealType.flat()
     this.singleMealType.map((item:any)=>{
      !this.updatedMealType.includes(item) && this.updatedMealType.push(item)
     })

     console.log(this.updatedMealType);
     
     
     
        
      })
    }catch(err){
      console.log("Error" + err);
      
    }
  }

  filterRecipe(key:any,value:any){
    this.allRecipes=this.dummyArray.filter((item:any)=>item[key].includes(value))
  }

  viewRecipe(id:any){
  if(sessionStorage.getItem("token")){
    this.route.navigateByUrl(`/View-Recipe/${id}`)
  }
  else{
  alert("Please login..")
  }

  }


}
