import { Component, OnInit, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

// Angular Material
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTooltipModule } from '@angular/material/tooltip';

// Services
import { AuthService } from '../../../services/auth.service';
import { User } from '../../../models/user.model';

interface MenuItem {
  label: string;
  icon: string;
  route?: string;
  children?: MenuItem[];
  badge?: number;
  isActive?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatListModule,
    MatIconModule,
    MatExpansionModule,
    MatTooltipModule
  ],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  private authService = inject(AuthService);
  public router = inject(Router);
  
  @Input() isOpen = true;
  @Output() toggle = new EventEmitter<void>();
  
  currentUser: User | null = null;

  menuItems: MenuItem[] = [
    {
      label: 'Dashboard',
      icon: 'dashboard',
      route: '/dashboard'
    },
    {
      label: 'Projects',
      icon: 'folder',
      route: '/projects',
      badge: 5
    },
    {
      label: 'Tasks',
      icon: 'assignment',
      route: '/tasks',
      badge: 12
    },
    {
      label: 'Team',
      icon: 'people',
      children: [
        { label: 'Members', icon: 'person', route: '/team/members' },
        { label: 'Roles', icon: 'admin_panel_settings', route: '/team/roles' }
      ]
    },
    {
      label: 'Calendar',
      icon: 'calendar_today',
      route: '/calendar'
    },
    {
      label: 'Reports',
      icon: 'analytics',
      children: [
        { label: 'Project Progress', icon: 'trending_up', route: '/reports/progress' },
        { label: 'Team Performance', icon: 'bar_chart', route: '/reports/performance' },
        { label: 'Time Tracking', icon: 'schedule', route: '/reports/time' }
      ]
    },
    {
      label: 'Settings',
      icon: 'settings',
      route: '/settings'
    }
  ];

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    // Update active state based on current route
    this.router.events.subscribe(() => {
      this.updateActiveStates();
    });
  }

  updateActiveStates() {
    const currentRoute = this.router.url;
    this.menuItems.forEach(item => {
      item.isActive = this.isItemActive(item, currentRoute);
    });
  }

  isItemActive(item: MenuItem, currentRoute: string): boolean {
    if (item.route === currentRoute) {
      return true;
    }
    if (item.children) {
      return item.children.some(child => child.route === currentRoute);
    }
    return false;
  }

  onToggleSidebar() {
    this.toggle.emit();
  }

  hasRole(role: string): boolean {
    return this.authService.hasRole(role);
  }
}