import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { RecipeModel } from '../model/recipeModel';

@Component({
  selector: 'app-manage-recipe',
  templateUrl: './manage-recipe.component.html',
  styleUrl: './manage-recipe.component.css'
})
export class ManageRecipeComponent implements OnInit {

  recipeDetails:RecipeModel={}
  cuisineArray:any=[]
  mealTypeArray:any=[]
  ingredients:any=[]
  instructions:any=[]

  constructor(private api:ApiService){}
  ngOnInit(): void {
    this.getAllRecipe()
  }

  getAllRecipe(){
    this.api.getAllRecipes().subscribe((res:any)=>{
      console.log(res);
      this.recipeDetails=res
      res.forEach((item:any)=>{
       ! this.cuisineArray.includes(item.cuisine) && this.cuisineArray.push(item.cuisine)
      })
      
    })
  }
}
