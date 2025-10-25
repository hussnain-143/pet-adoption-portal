import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './components/header/header';
import { PetCard } from './components/pet-card/pet-card';
import { Home } from './pages/home/home';
import { PetDetails } from './pages/pet-details/pet-details';
import { Filter } from './components/filter/filter';

@NgModule({
  declarations: [
    App,
    Header,
    PetCard,
    Home,
    PetDetails,
    Filter
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
