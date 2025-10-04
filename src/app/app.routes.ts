import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { RecipesComponent } from './recipes/recipes.component';
import { SavedRecipeComponent } from './saved-recipe/saved-recipe.component';
import { ViewRecipeComponent } from './view-recipe/view-recipe.component';
import { ProfileComponent } from './profile/profile.component';
import { PnfComponent } from './pnf/pnf.component';

export const routes: Routes = [

    // lazy loadded module :  // http://localhost:4200/admin

    {
        path:'admin' , loadChildren:()=>import('./admin/admin.module').then(m=>m.AdminModule)
    },

    {
        path:'',component:HomeComponent
    },
    {
        path:'about',component:AboutComponent
    },
    {
        path:'contact',component:ContactComponent
    },
    {
        path:'login',component:LoginComponent
    },
    {
        path:'register',component:RegisterComponent
    },
    {
        path:'All-Recipes',component:RecipesComponent
    },
    {
        path:'saved-Recipes',component:SavedRecipeComponent
    },
    {
        path:'View-Recipe/:id',component:ViewRecipeComponent
    },
    {
        path:'profile',component:ProfileComponent
    },
    {
        path:'**',component:PnfComponent
    }

];
