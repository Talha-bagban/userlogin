import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { PanelModule } from 'primeng/panel';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { CommonModule, KeyValuePipe, NgClass, NgFor, NgIf, NgTemplateOutlet } from '@angular/common';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { InputGroup } from 'primeng/inputgroup';
import { InputGroupAddon } from 'primeng/inputgroupaddon';
import { Chips } from 'primeng/chips';
import { InputSwitch, InputSwitchModule } from 'primeng/inputswitch';
import { DashboardConfig } from '../../enums/dashboard-config';
import { FormsModule, NgModel } from '@angular/forms';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [PanelModule, AvatarModule, ButtonModule, MenuModule, OverlayPanelModule,
     FormsModule, CommonModule, ChartModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  // chart-1
  data = {
  labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
  datasets: [
    {
      label: 'Performance',
      backgroundColor: '#1b3c73',  // Primary blue #1E88E5
      borderRadius: 6,
      data: [65, 59, 80, 81, 56, 55, 40]
    },
    {
      label: 'Efficiency',
      backgroundColor: '#10b981',  // Soft green #43A047
      borderRadius: 6,
      data: [28, 48, 40, 19, 86, 27, 90]
    }
  ]
};

options = {
  maintainAspectRatio: false,
  aspectRatio: 1.1,
  responsive: true,
  plugins: {
    legend: {
      labels: {
        color: '#2D3748', // dark gray
        font: {
          size: 14,
          weight: 'bold'
        }
      }
    },
    tooltip: {
      backgroundColor: '#f1f5f9',
      titleColor: '#1a202c',
      bodyColor: '#2d3748',
      borderColor: '#cbd5e0',
      borderWidth: 1
    }
  },
  scales: {
    x: {
      ticks: {
        color: '#4A5568', // muted gray
        font: {
          weight: 500
        }
      },
      grid: {
        color: '#E0E0E0',
        drawBorder: false
      }
    },
    y: {
      ticks: {
        color: '#4A5568'
      },
      grid: {
        color: '#E0E0E0',
        drawBorder: false
      }
    }
  }
};





}
