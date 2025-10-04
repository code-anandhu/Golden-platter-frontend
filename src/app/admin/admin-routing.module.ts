import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DownloadListComponent } from './download-list/download-list.component';
import { UserListComponent } from './user-list/user-list.component';
import { RecipeListComponent } from './recipe-list/recipe-list.component';
import { RequestListComponent } from './request-list/request-list.component';
import { ManageRecipeComponent } from './manage-recipe/manage-recipe.component';

const routes: Routes = [
  // http://localhost:4200/admin
  {
    path:'',component:DashboardComponent
  },
  // http://localhost:4200/admin
  {
    path:'downloadList', component:DownloadListComponent
  },

   {
    path:'userList', component:UserListComponent
  },

    {
    path:'recipeList', component:RecipeListComponent
  },

    {
    path:'requestList', component:RequestListComponent
  },


    {
    path:'recipe/add', component:ManageRecipeComponent
  },


    {
    path:'recipe/edit/:id', component:ManageRecipeComponent
  },


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
