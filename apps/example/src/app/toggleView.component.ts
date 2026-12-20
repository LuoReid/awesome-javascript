import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'paToggleView',
  templateUrl: 'toggleView.component.html',
  imports: [CommonModule, FormsModule],
})
export class PaToggleView {
  showContent: boolean = true;
}
