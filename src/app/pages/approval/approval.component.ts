import { JsonPipe, NgClass, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DynamicFormComponentComponent } from '../../shared/components/custom-form/form-control/dynamic-form-component/dynamic-form-component.component';

@Component({
  selector: 'app-approval',
  standalone: true,
  imports: [ReactiveFormsModule, DynamicFormComponentComponent],
  templateUrl: './approval.component.html',
  styleUrl: './approval.component.scss'
})
export class ApprovalComponent {

  formFields = [
  { name: 'fullName', label: 'Full Name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'age', label: 'Age', type: 'number', required: false },
  { name: 'subscribe', label: 'Subscribe to newsletter', type: 'checkbox', required: false }
];

onDynamicFormSubmit(data: any) {
  console.log('Dynamic approval-Form Data:', data);
}



  // dynamicForm: FormGroup = new FormGroup({});
//    dynamicForm!: FormGroup;
//   formFields: any[] = [];

//   constructor(private fb: FormBuilder) {}

//   ngOnInit(): void {
//     this.formFields = [
//       { type: 'text', label: 'Full Name', name: 'fullName', required: true, class: 'col-md-4' },
//       { type: 'email', label: 'Email Address', name: 'email', required: true, class: 'col-md-4' },
//       { type: 'password', label: 'Password', name: 'password', required: true , class: 'col-md-4'},
//       { type: 'date', label: 'Date of Birth', name: 'dob', required: false, class: 'col-md-4' },
//       { type: 'select', label: 'Country', name: 'country', required: true, options: ['India', 'USA', 'UK'], class: 'col-md-4' },
//       { type: 'radio', label: 'Gender', name: 'gender', required: true, options: ['Male', 'Female', 'Other'], class: 'col-md-4' },
//       { type: 'checkbox', label: 'Accept Terms', name: 'terms', required: true, class: 'col-md-4' },
//       { type: 'textarea', label: 'About You', name: 'about', required: false, class: 'col-md-12' }
//     ];
//     this.buildForm();
//   }

//   buildForm(): void {
//     const group: any = {};

//     this.formFields.forEach(field => {
//       if (field.type === 'checkbox') {
//         group[field.name] = [false, field.required ? Validators.requiredTrue : null];
//       } else {
//         group[field.name] = ['', field.required ? Validators.required : null];
//       }
//     });
//     this.dynamicForm = this.fb.group(group);
//   }

//   onSubmit(): void {
//     if (this.dynamicForm.valid) {
//       console.log('Form Data:', this.dynamicForm.value);
//       alert('Form submitted successfully!');
//     } else {
//       this.dynamicForm.markAllAsTouched();
//     }
//   }
 }
