import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  FormControl,

  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { MatIcon } from '@angular/material/icon';
import { NgClass } from '@angular/common';
import { APPSTORE } from '../../../store/app';
import { AUTHSTORE } from '../../../store/auth';

import { HotToastService } from '@ngxpert/hot-toast';
import { newuserdata } from '../../../models/auth';
import { Router } from '@angular/router';
import { InputWrapper } from '../../../components/input-wrapper/input-wrapper';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-update-data-form',
  imports: [ReactiveFormsModule, MatIcon, NgClass, InputWrapper],
  templateUrl: './update-data-form.html',
  standalone: true,
})
export class UpdateDataForm {
  app = inject(APPSTORE);
  auth = inject(AUTHSTORE);
  fb = inject(FormBuilder);
  toast = inject(HotToastService);
  router = inject(Router);
  isLoading = signal(false);
  form = this.fb.group({
    username: new FormControl<string | null>(null),
    password: new FormControl<string | null>(null, [Validators.minLength(6)]),
    newPassword: new FormControl<string | null>(null, Validators.minLength(6)),
    cPassword: new FormControl<string | null>(null, Validators.minLength(6)),
  });
  checkError(controlName: string, errorName: string) {
    return this.form.get(controlName)?.dirty && this.form.get(controlName)?.hasError(errorName);
  }
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const formValue = Object.fromEntries(
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      Object.entries(this.form.value).filter(([_, v]) => v != null),
    ) as newuserdata;

    this.isLoading.set(true);
    this.auth
      .updateData(formValue)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: () => {
          if (formValue.password) {
            this.toast.success('user data updated,please re-login');
            this.router.navigate(['auth', 'login']);
            this.auth.reset();
            return;
          }
          return this.toast.success('user data updated');
        },
        error: (message) => {
          this.toast.error(message || 'error occurred');
        },
      });
  }
}
