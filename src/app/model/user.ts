import { FormControl } from '@angular/forms';
import { FormControlType } from './form-control-type';


export interface CustomFormGroup {
   propertyName: string;
  formControl: FormControl;
  type: FormControlType;
  placeholder?: string;
  disabled?: boolean;
  hidden?: boolean;
  filter?: boolean;
  label?: string;
  sideText?: string;
  class?: string;
  helpText?: string;
  pattern?: RegExp;
}

export class UserRegister {
  userId: number;
  emailId: string;
  fullName: string;
  password: string;

  constructor() {
    this.userId = 0;
    this.emailId = '';
    this.fullName = '';
    this.password = '';
  }
}

export class LoginModel {
  emailId: string;
  password: string;

  constructor() {
    this.emailId = '';
    this.password = '';
  }
}

export interface Product {
  id: number;
  name: string;
  price: number;
}