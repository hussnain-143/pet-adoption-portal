import { Component,EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-filter',
  standalone: false,
  templateUrl: './filter.html',
  styleUrl: './filter.scss',
})
export class Filter {
  @Output() filterChange = new EventEmitter<string>();

  onFilterChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.filterChange.emit(selectElement.value);
  }

}
