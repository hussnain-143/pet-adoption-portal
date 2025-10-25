import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PetService } from '../../services/pet';
import { Pet } from '../../models/pet.model';

@Component({
  selector: 'app-pet-details',
  standalone: false,
  templateUrl: './pet-details.html',
  styleUrl: './pet-details.scss',
})
export class PetDetails {

  pet: Pet | undefined;

  constructor(private route: ActivatedRoute, private petService: PetService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.petService.getPetById(id).subscribe(pet => {
      this.pet = pet;
    });
  }

  goBack() {
    
  }
}
