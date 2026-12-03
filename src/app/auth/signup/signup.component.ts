import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import registerRequest from '../../request/registerRequest';
import { Router, RouterLink } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { AuthService } from '../../../service/auth.service';
import { showResponseFailure, showResponseSuccess } from '../../response/sweetAlert';


@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, HttpClientModule, CommonModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent implements OnInit {
  constructor(private http:HttpClient, private router:Router, private authService: AuthService){}
  ngOnInit(): void {

  }
  @Output() toggleMode = new EventEmitter<void>();
  isContinue: boolean = false;
  formData: registerRequest = {
    username: '',
    password: '',
    repassword: '',
  };
  onToggleMode() {
    this.toggleMode.emit();
  }
  onSubmitRegister(form: NgForm) {
    this.isContinue = true;
    if (form.invalid) {
      return;
    }

    const forms = form.value as registerRequest;
    if (forms.password !== forms.repassword) {
      showResponseFailure('Mật khẩu nhập lại không khớp.');
      return;
    }

    this.formData = { ...this.formData, ...forms };

    this.authService.signup(this.formData)
      .subscribe({
        next: (v: any) => {
          if (v?.success === false) {
            showResponseFailure(v.message ?? 'Đăng ký thất bại');
            return;
          }
          showResponseSuccess(v?.message ?? 'Đăng ký thành công');
          this.router.navigate(['/']);
        },
        error: (e) => showResponseFailure(this.extractErrorMessage(e)),
      });
  }

  private extractErrorMessage(e: any): string {
    const errors = e?.error?.error;
    if (errors && typeof errors === 'object') {
      return Object.values(errors).join('\n');
    }
    const message = e?.error?.message ?? e?.message ?? 'Đăng ký thất bại';
    return Array.isArray(message) ? message.join('\n') : message;
  }
}
