import { NgClass } from '@angular/common';
import { Component, Input, input } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';

@Component({
  selector: 'app-number-field',
  standalone: true,
  imports: [InputNumberModule,ReactiveFormsModule,FormsModule],
  templateUrl: './number-field.component.html',
  styleUrl: './number-field.component.scss'
})
export class NumberFieldComponent {

  
}
