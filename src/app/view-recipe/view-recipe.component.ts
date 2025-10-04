import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { ApiService } from '../services/api.service';
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'


@Component({
  selector: 'app-view-recipe',
  standalone: true,
  imports: [HeaderComponent, RouterLink],
  templateUrl: './view-recipe.component.html',
  styleUrl: './view-recipe.component.css'
})
export class ViewRecipeComponent implements OnInit{
    recipeId:string=""
    recipe:any={}
    relatedRecipe:any=[]
  constructor(private ar:ActivatedRoute,private api:ApiService){}
  ngOnInit(): void {
    this.ar.params.subscribe((item:any)=>{
      console.log(item);
      this.recipeId=item.id
      this.getARecipe(this.recipeId)
      
    })
    
  }
  getARecipe(recipeId:string){
    try{
      this.api.getARecipes(recipeId).subscribe((res:any)=>{
        console.log(res);
        this.recipe=res
        this.getRelatedRecipe(res.cuisine)
        
      })
    }catch(err){
      console.log("Error"+err);
      
    }
  }

  getRelatedRecipe(cuisine:any){
  try{
this.api.getRelatedRecipe(cuisine).subscribe((res:any)=>{
  console.log(res);
  this.relatedRecipe=res
})
  }
  catch(err){
 console.log("Error"+err);
  }

}

addSavedRecipe(){
  this.api.addSavedRecipe(this.recipeId,this.recipe).subscribe({
    next:(res:any)=>{
      console.log(res);
      alert("Recipe added successfully...")
      
    },
    error:(err:any)=>{
      console.log(err);
      alert(err.error)
      
    }
  })
}
downloadRecipe(){
  this.api.downloadRecipe(this.recipeId,this.recipe).subscribe({
    next:(res:any)=>{
      console.log(res);
      this.generatePDF()
      
    },
    error:(err:any)=>{
      console.log(err);
      
    }
  })
}

generatePDF(){
  const pdf = new jsPDF()

  // for styling
    pdf.setFontSize(16)
    pdf.setTextColor("red")
    pdf.text(this.recipe.name,10,10)
    pdf.setFontSize(12)
    pdf.setTextColor("black")

    // pdf contents 

    pdf.text(`Cuisine : ${this.recipe.cuisine}`,10,20)
    pdf.text(`Servings : ${this.recipe.servings}`,10,25)
    pdf.text(`Mode of Cooking : ${this.recipe.difficulty}`,10,30)
    pdf.text(`Total Preparation Time : ${this.recipe.prepTimeMinutes} Minutes,10,35)
    pdf.text(Total Cooking Time : ${this.recipe.cookTimeMinutes} Minutes`,10,40)
    pdf.text(`Total Calorie Per Servings : ${this.recipe.caloriesPerServing}`,10,45)

    // table creation 

    let head = [['Ingredients Needed','Cooking Instructions']]
    let body = []

    body.push([this.recipe.ingredients,this.recipe.instructions])
    //table generation 
    autoTable(pdf,{head,body,startY:50})
    // open new window
    pdf.output('dataurlnewwindow')
    pdf.save('download-recipe.pdf')
}


}
