import { Component, OnInit } from '@angular/core';
import { AuthService } from '@api/auth/auth.service';
import { HelperService, Popup_m } from '@core/services/helper.service';
import { ListenerService } from '@core/services/listener.service';
import { ButtonComponent } from '@shared/ui/button/button.component';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  imports: [ButtonComponent]
})
export class HeaderComponent implements OnInit {

  constructor(
    public listener:ListenerService,
    private helper: HelperService,
    private auth: AuthService,
  ) {
  }

  ngOnInit() {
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