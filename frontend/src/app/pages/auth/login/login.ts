import { Component, inject, signal } from '@angular/core';
import { InputWrapper } from '../../../components/input-wrapper/input-wrapper';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';

import { login } from '../../../models/auth';
import { NgClass } from '@angular/common';
import { HotToastService } from '@ngxpert/hot-toast';
import { Router, RouterLink } from '@angular/router';
import { APPSTORE } from '../../../store/app';
import { AUTHSTORE } from '../../../store/auth';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-login-form',
  imports: [MatIcon, ReactiveFormsModule, InputWrapper, NgClass, RouterLink],
  templateUrl: './login.html',
  standalone: true,
  host: {
    class: 'overflow-hidden',
  },
})
export class Login {
  auth = inject(AUTHSTORE);
  app = inject(APPSTORE);
  fb = inject(NonNullableFormBuilder);
  toast = inject(HotToastService);
  error = signal<boolean>(false);
  router = inject(Router);
  isLoading = signal<boolean>(false);
  signinForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  checkError(controlName: string, errorName: string) {
    return (
      this.signinForm.get(controlName)?.dirty &&
      this.signinForm.get(controlName)?.touched &&
      this.signinForm.get(controlName)?.hasError(errorName)
    );
  }
  onLogin() {
    if (!this.signinForm.valid) {
      this.signinForm.markAllAsTouched();
      return;
    }
    this.error.set(false);
    this.isLoading.set(true);
    const { email, password } = this.signinForm.value;
    this.auth
      .login({ email, password } as login)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: ({ message }) => {
          this.toast.success(message);
          console.log(this.auth.user());

          this.router.navigate(['/']);
        },
        error: (message) => {
          this.error.set(true);
          this.toast.error(message || 'error occurred');
        },
      });
  }
}
