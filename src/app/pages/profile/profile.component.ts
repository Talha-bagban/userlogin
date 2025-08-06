import { Component } from '@angular/core';
import { DynamicFormComponentComponent } from '../../shared/components/custom-form/form-control/dynamic-form-component/dynamic-form-component.component';
import { ProductListComponent } from '../product-list/product-list/product-list.component';
import { CartComponent } from '../cart/cart.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [DynamicFormComponentComponent, ProductListComponent,CartComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
   formFields = [
  { name: 'fullName', label: 'Full Name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'age', label: 'Age', type: 'number', required: false },
  { name: 'subscribe', label: 'Subscribe to newsletter', type: 'checkbox', required: false }
];

onDynamicFormSubmit(data: any) {
  console.log('Dynamic profile-Form Data:', data);
}
}
