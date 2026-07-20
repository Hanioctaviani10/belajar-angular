import { Component, effect, OnInit, signal } from '@angular/core';
import { ROUTES_menu } from './menu-item';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Entity_User } from 'src/app/core/models/entities/user.entity';
import { HelperService, Popup_m } from 'src/app/core/services/helper.service';
import { AuthService } from '@api/auth/auth.service';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '@shared/ui/button/button.component';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  imports: [CommonModule, RouterLink, RouterLinkActive, ButtonComponent]
})
export class SidebarComponent implements OnInit {

  menuItems = ROUTES_menu;
  menuOpen: any;
  isMenuOpen: any = false;
  sidebarOpen: boolean = false;
  counting: any = {};
  stateRole = signal(false)
  showLogout: boolean = false;

  user = Entity_User.state;
  userImageError = signal(false);
  validatedAvatarUrl = signal<string>('dummy/avatar1.png');
  readonly isRemote = window.self !== window.top;

  vendorName: string = '';

  constructor(
    private router: Router,
    private auth: AuthService,
    private helper: HelperService,
  ) {}

  async ngOnInit() {
    this.showLogout = window.location.href.includes('localhost');
    this.detectActiveMenu();
    const currentState = await this.helper.getStorage('state')
    if (currentState) {
      this.stateRole.set(true)
    }
  }

  getUserAvatar(): string {
    return this.validatedAvatarUrl();
  }

  onAvatarError() {
    console.log('Avatar failed to load, switching to dummy');
    this.userImageError.set(true);
    this.validatedAvatarUrl.set('/dummy/avatar1.png');
  }

  detectActiveMenu() {
    const currentUrl = this.router.url;

    for (const menu of this.menuItems) {
      if (menu.submenu && menu.submenu.length > 0) {
        const match = menu.submenu.some((item: any) =>
          currentUrl.includes(item.path)
        );
        if (match) {
          // this.menuOpen = menu.slug;
          this.toggleMenu(menu.slug, menu.submenu);
          break;
        }
      } else if (currentUrl.includes(menu.path!)) {
        this.menuOpen = menu.slug;
        // break;
      }
    }
  }

  toggleMenu(slug?: any, submenu: any = []) {
    if (submenu?.length > 0) {
      if (this.menuOpen === slug) {
        this.menuOpen = null;
      } else {
        this.menuOpen = slug;
      }

      this.isMenuOpen = !this.isMenuOpen;
    } else {
      this.menuOpen = slug;
    }
  }

  toggleSidebarMobile() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebarMobile() {
    this.sidebarOpen = false;
  }

  isMenuOpened(slug: string): boolean {
    return this.menuOpen == slug;
  }

  onLogout() {
    const data: Popup_m = {
      title: 'Konfirmasi Keluar',
      type: 'delete',
      button: 'Keluar',
      message: 'Apakah kamu yakin ingin keluar dari akun?',
    };

    this.helper.confirmationAlert(data).then((res) => {
      if (res) {
        this.auth.logout();
      }
    });
  }

}
