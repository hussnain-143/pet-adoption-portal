import { Component , Input} from '@angular/core';

import { Pet } from '../../models/pet.model';
import { Router } from '@angular/router';
@Component({
  selector: 'app-pet-card',
  standalone: false,
  templateUrl: './pet-card.html',
  styleUrl: './pet-card.scss',
})
export class PetCard {

  @Input() pet!: Pet;

  constructor(private router: Router) {}

  viewDetails() {
    this.router.navigate(['/pet', this.pet.id]);
  }
}
