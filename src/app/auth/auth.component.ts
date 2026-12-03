import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { LoginComponent } from "./login/login.component";
import { SignupComponent } from "./signup/signup.component";

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [HttpClientModule, CommonModule, LoginComponent, SignupComponent],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent implements OnInit {
  isLoginMode = true;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.syncModeWithUrl();
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.syncModeWithUrl());
  }

  private syncModeWithUrl(): void {
    this.isLoginMode = !this.router.url.startsWith('/auth/signup');
  }

  toggleMode(): void {
    const target = this.isLoginMode ? '/auth/signup' : '/auth/login';
    this.router.navigate([target]);
  }
}
