import { Injectable } from '@angular/core';
import { Pet } from '../models/pet.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PetService {
  private pets: Pet[] = [
    { id: 1, name: 'Buddy', type: 'Dog', age: 2, description: 'Friendly Golden Retriever', image: 'assets/dog1.jpg' },
    { id: 2, name: 'Whiskers', type: 'Cat', age: 1, description: 'Playful Tabby Cat', image: 'assets/cat1.jpg' },
    { id: 3, name: 'Max', type: 'Dog', age: 3, description: 'Loyal German Shepherd', image: 'assets/dog2.jpg' },
    { id: 4, name: 'Mittens', type: 'Cat', age: 2, description: 'Cuddly Persian Cat', image: 'assets/cat2.jpg' }
  ];

  getPets(): Observable<Pet[]> {
    return of(this.pets);
  }

  getPetById(id: number): Observable<Pet | undefined> {
    return of(this.pets.find(pet => pet.id === id));
  }

  filterPets(type: string): Observable<Pet[]> {
    if (type === 'All') {
      return of(this.pets);
    }
    return of(this.pets.filter(pet => pet.type === type));
  }
}