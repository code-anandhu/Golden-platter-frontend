import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';


@Component({
  selector: 'app-recipe-list',
 templateUrl: './recipe-list.component.html',
  styleUrl: './recipe-list.component.css',
  
})
export class RecipeListComponent implements OnInit {
  allRecipe:any=[]
  constructor(private api : ApiService){}
  ngOnInit(): void {
   this.getAllRecipe()
  }

  getAllRecipe(){
   this.api.getAllRecipes().subscribe((res:any)=>{
    console.log(res);
    this.allRecipe=res
    
   })
  }

}
