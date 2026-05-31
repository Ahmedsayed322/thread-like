import { Component, inject, signal } from '@angular/core';
import { InputWrapper } from '../../../components/input-wrapper/input-wrapper';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NgClass } from '@angular/common';
import { AUTHSTORE } from '../../../store/auth';
import { HotToastService } from '@ngxpert/hot-toast';
import { MatIcon } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { signup } from '../../../models/auth';
import { APPSTORE } from '../../../store/app';
import { finalize } from 'rxjs';

function checkPasswords(control: AbstractControl) {
  const password = control.get('password')?.value;
  const cPassword = control.get('cPassword')?.value;
  return password === cPassword ? null : { noMatch: true };
}
@Component({
  selector: 'app-signup',
  imports: [ InputWrapper, NgClass, ReactiveFormsModule, MatIcon, RouterLink],
  templateUrl: './signup.html',
  standalone: true,
})
export class Signup {
  fb = inject(NonNullableFormBuilder);
  auth = inject(AUTHSTORE);
  app = inject(APPSTORE);
  toast = inject(HotToastService);
  router = inject(Router);
  error = signal<boolean>(false);
  isLoading = signal<boolean>(false);
  signupForm = this.fb.group(
    {
      email: ['', [Validators.required, Validators.email]],
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      cPassword: ['', [Validators.required, Validators.minLength(6)]],
      gender: ['', [Validators.required]],
    },
    { validators: checkPasswords },
  );
  checkError(controlName: string, errorName: string) {
    return (
      this.signupForm.get(controlName)?.dirty &&
      this.signupForm.get(controlName)?.touched &&
      this.signupForm.get(controlName)?.hasError(errorName)
    );
  }
  onSignup() {
    if (!this.signupForm.valid) {
      this.signupForm.markAllAsTouched();
      return;
    }
    const { email, password, cPassword, username, gender } = this.signupForm.value;
    this.error.set(false);
    this.isLoading.set(true);
    this.auth
      .signup({ email, username, cPassword, gender, password } as signup)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: ({ message }) => {
          this.toast.success(message);
          this.router.navigate(['/']);
        },
        error: (e) => {
          this.error.set(true);
          console.log(e);

          this.toast.error(e || 'error occurred');
        },
      });
  }
}
