import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { PetDetails } from './pages/pet-details/pet-details';

const routes: Routes = [
  { path: '', component: Home },
  { path: 'pet/:id', component: PetDetails },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
