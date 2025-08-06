import { Component } from '@angular/core';
import { UserService } from '../../../services/user.service';
import { NgClass, NgFor, NgIf, NgTemplateOutlet } from '@angular/common';
import { InputSwitch } from 'primeng/inputswitch';
import { DashboardConfig } from '../../../enums/dashboard-config';
import { ButtonModule } from 'primeng/button';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { PanelModule } from 'primeng/panel';
import { FormsModule, NgModel } from '@angular/forms';


@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [NgTemplateOutlet,NgClass,NgFor, InputSwitch,NgIf, ButtonModule, OverlayPanelModule,InputSwitch, PanelModule,
    FormsModule],
  templateUrl: './demo.component.html',
  styleUrl: './demo.component.scss'
})
export class DemoComponent {
  constructor(private userService: UserService) {
    this.getUsers()
  }
  isAllPanelCollapsed = true;

  // dashboardConfigs = {
  //   leaves: true,
  //   payslip: true,
  //   identificationNumbers: true,
  //   bankAccounts: true,
  //   personalContacts: true
  // }
  // dashboardConfigsEnum = DashboardConfig;
  // onDashboardConfigChange(key: string, value: boolean) {
  //   this.dashboardConfigs[key] = value;
  // }
  // trackByKey(index: number, item: any): string {
  //   return item.key;
  // }

  dashboardConfigs: Record<keyof typeof DashboardConfig, boolean> = {
    leaves: true,
    payslip: true,
    identificationNumbers: true,
    bankAccounts: true,
    personalContacts: true
  };

  dashboardConfigsEnum = DashboardConfig;

  get dashboardConfigArray() {
    return Object.keys(this.dashboardConfigs) as Array<keyof typeof DashboardConfig>;
  }
  trackByKey(index: number, key: string): string {
    return key;
  }
  onDashboardConfigChange(key: keyof typeof DashboardConfig, value: boolean) {
    this.dashboardConfigs[key] = value;
    console.log(key, value);
  }



  items: { label?: string; icon?: string; separator?: boolean }[] = [];
  ngOnInit() {
    this.items = [
      {
        label: 'Refresh',
        icon: 'pi pi-refresh'
      },
      {
        label: 'Search',
        icon: 'pi pi-search'
      },
      {
        separator: true
      },
      {
        label: 'Delete',
        icon: 'pi pi-times'
      }
    ];
  }

  getAllUsers: any[] = [];
  getUsers() {
    this.userService.getUsers().subscribe((data: any) => {
      this.getAllUsers = data.data
    })
  }
}
