
import { Component, inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { LoginModel } from '../../model/user';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  showLogin = true;


  constructor(private userServices: UserService, private router: Router) { }

  toggleForm() {
    this.showLogin = !this.showLogin;
  }

  loginObj: LoginModel = new LoginModel();
  onLogin() {
    this.userServices.onLogin(this.loginObj).subscribe((res: any) => {
      alert('user Found, login succesfuly')
      localStorage.setItem('logData', JSON.stringify(res))
      this.router.navigateByUrl('/dashboard')
    }, error => {
      alert('Wrong Credentials')
    })
  }
  // onLogin() {
  //   this.userServices.onLogin(this.loginObj).subscribe((res: any) => {
  //     alert('User Found ,Login Succesfully')
  //     localStorage.setItem('logData', JSON.stringify(res.data))
  //     this.router.navigateByUrl('/dashboard')
  //   }, error => {
  //     alert('Wrong Credentials..')
  //   })
  // }

















  // registerObj: UserRegister = new UserRegister();
  // onRegister() {
  //   this.userServices.registerUser(this.registerObj).subscribe((res: UserRegister) => {
  //     alert('User Registration Complete')
  //   }, error => {
  //     alert(error.error)
  //   })
  // }
}
