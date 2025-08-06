import { NgFor, NgIf } from '@angular/common';
import { Component, EventEmitter, OnInit, Output, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-dynamic-form-component',
  standalone: true,
  imports: [ReactiveFormsModule, NgFor, NgIf],
  templateUrl: './dynamic-form-component.component.html',
  styleUrl: './dynamic-form-component.component.scss'
})
export class DynamicFormComponentComponent implements OnInit {

  @Input() fields: any[] = [];
  @Output() formSubmit = new EventEmitter<any>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.buildForm();
  }
  buildForm(): void {
    const group: any = {};
    this.fields.forEach(field => {
      if (field.type === 'checkbox') {
        group[field.name] = [false, field.required ? Validators.requiredTrue : null];
      }
      else {
        group[field.name] = ['', field.required ? Validators.required : null]
      }
    });
    this.form = this.fb.group(group);
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.formSubmit.emit(this.form.value);
    } else {
      this.form.markAllAsTouched();
    }
  }
  getErrorMessage(controlName: string, label: string): string {
    const control = this.form.get(controlName);
    if (control?.errors?.['required']) {
      return `${label} is required.`;
    }
    if (control?.errors?.['requiredTrue']) {
      return `You must agree to ${label}.`;
    }
    if (control?.errors?.['email']) {
      return `Enter a valid email address.`;
    }
    return 'Invalid input.';
  }
}
