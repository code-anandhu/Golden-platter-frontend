import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-saved-recipe',
  standalone: true,
  imports: [HeaderComponent, FooterComponent],
  templateUrl: './saved-recipe.component.html',
  styleUrl: './saved-recipe.component.css'
})
export class SavedRecipeComponent implements OnInit {
  constructor(private api:ApiService){}

  savedRecipes:any=[]

  ngOnInit(): void {
    this.getSavedRecipe()
  }

  getSavedRecipe(){
  this.api.getSavedRecipe().subscribe({
    next:(res:any)=>{
      console.log(res);
      this.savedRecipes=res
      
    },
    error:(err:any)=>{
      console.log(err);
      
    }
  })
  }

  deleteRecipe(recipeId:any){
    this.api.deleteSavedRecipe(recipeId).subscribe({
      next:(res:any)=>{
        console.log(res);
        alert("Recipe Deleted")
        this.getSavedRecipe()
        
      },
      error:(err:any)=>{
        console.log(err);
        
      }
    })
  }

}
