import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { InputTextComponent } from '@shared/ui/input-text/input-text.component';
import { ButtonComponent } from "@shared/ui/button/button.component";
import { HelperService, Popup_m } from '@core/services/helper.service';
import { AuthService } from '@api/auth/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    InputTextComponent,
    ButtonComponent
  ],
})
export class LoginComponent implements OnInit {
  form!: FormGroup;
  loading = signal(false);

  constructor(
    private fb: FormBuilder,
    private helper: HelperService,
    private auth: AuthService
  ) { }


  ngOnInit() {
    this.setupForm();
  }

  setupForm() {
    this.form = this.fb.group({
      phone: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.helper.showLoading();
    this.auth.post_login(this.form.value)
    .then(() => {
      this.helper.routerLink('/u/dashboard');
    }).catch((err: any) => {
      const data: Popup_m = {
        title: 'Gagal Masuk ke Akun',
        type: 'error',
        button: 'Oke',
        message: err || 'Terjadi kesalahan saat masuk ke akun. Silakan coba lagi.',
        showCancel: false,
      };

      this.helper.confirmationAlert(data).then((res) => {
        if (res) {
          console.log('');
        }
      });
    }).finally(() => {
      this.loading.set(false);
      this.helper.dismissLoading();
    });
  }


}
