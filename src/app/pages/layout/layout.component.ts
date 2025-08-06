import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { UserService } from '../../services/user.service';
import { SidebarModule } from 'primeng/sidebar';
import { Button } from 'primeng/button';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-layout', 
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, SidebarModule, ToggleSwitchModule,FormsModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {
  constructor(private router: Router,private userService: UserService) { }
  //  sidebarVisible: boolean = true;
   change_bg: boolean = false;
  onLogout() {
    localStorage.removeItem('logData')
    this.router.navigateByUrl('/login')
  }
  toggleTheme(){
    if(this.change_bg){
      if(!document.body.classList.contains('change_bg')) {
        document.body.classList.add('change_bg');
        console.log(this.change_bg)
      }
    }
    else if (!this.change_bg){
      if(document.body.classList.contains('change_bg')) {
        document.body.classList.remove('change_bg');
        console.log(this.change_bg)
      }
    }
  }

}
