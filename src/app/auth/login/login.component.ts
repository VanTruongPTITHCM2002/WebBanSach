import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  HttpClient,
  HttpClientModule,
  HttpStatusCode,
} from '@angular/common/http';
import {
  Component,
  EventEmitter,
  Inject,
  OnDestroy,
  OnInit,
  Output,
  PLATFORM_ID,
} from '@angular/core';
import { FormControl, FormGroup, FormsModule, NgForm, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import {
  showResponseFailure,
  showResponseSuccess,
} from '../../response/sweetAlert';
import { enviroment } from '../../../enviroment';
import { AuthService } from '../../../service/auth.service';
import { AuthService as AppAuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, HttpClientModule, CommonModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit, OnDestroy {
  constructor(
    private http: HttpClient,
    private cookieService: CookieService,
    private router: Router,
    private authService: AuthService,
    private appAuthService: AppAuthService,
    @Inject(PLATFORM_ID) private plaformId: object
  ) {}
  ngOnDestroy(): void {}
  ngOnInit(): void {}
  @Output() toggleMode = new EventEmitter<void>();
  isSubmit: boolean = false;

  onToggleMode() {
    this.toggleMode.emit();
  }
  
  onSubmit(form: NgForm) {
    this.isSubmit = true;
    if (form.valid) {
      const { username, password } = form.value;
      this.authService.login(username, password)
        .subscribe({
          next: (v: any) => {
            if (!v.success) {
              return showResponseFailure(v.message);
            }

            showResponseSuccess(v.message);
            this.authService.setAutheticate();
            this.appAuthService.setAuthenticated(username);
            isPlatformBrowser(this.plaformId) &&
              localStorage.setItem('username', username);
            this.router.navigate(['/']);
          },
          error: (e) =>  {
            showResponseFailure(e.error.message || 'Đăng nhập thất bại');
          }
        });
    } else {
      console.log('Form is invalid');
    }
  }
}
