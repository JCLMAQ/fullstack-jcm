import { Component, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { RouterModule } from '@angular/router';
import { AppStore } from '@fe/stores';
import { MENU_ITEMS_TOKEN } from '@fe/tokens';
import { ResponsiveService } from '../../services/responsive/responsive-service';
import { MenuItem } from './menu-item/menu-item';
import { SidenavHeader } from './sidenav-header/sidenav-header';

@Component({
  selector: 'lib-custom-sidenav',
  imports: [
    MenuItem,
    MatSidenavModule,
    MatListModule,
    RouterModule,
    MatIconModule,
    SidenavHeader,
  ],
  templateUrl: './custom-sidenav.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './custom-sidenav.scss',
})
export class CustomSidenav {
  // public menuItems = inject(MENU_ITEMS) as MenuItems[];
  appStore = inject(AppStore);

  public menuItems = inject(MENU_ITEMS_TOKEN);

  responsiveService = inject(ResponsiveService);

  collapsed = computed(() => this.responsiveService.isCollapsed());
}
