import { Component, OnInit } from '@angular/core';
import { PetService } from '../../services/pet';
import { Pet } from '../../models/pet.model';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  pets: Pet[] = [];

  constructor(private petService: PetService) {}

  ngOnInit() {
    this.petService.getPets().subscribe(pets => {
      this.pets = pets;
    });
  }

  onFilterChange(type: string) {
    this.petService.filterPets(type).subscribe(pets => {
      this.pets = pets;
    });
  }

}
