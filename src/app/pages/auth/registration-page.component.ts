import { NgClass, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserStore } from '../../core/user.store';

@Component({
  selector: 'fit-registration-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, NgClass, NgIf],
  templateUrl: './registration-page.component.html',
  styleUrl: './registration-page.component.scss',
})
export class RegistrationPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly userStore = inject(UserStore);

  isClient = true;
  isTrainer = false;

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    phone: ['', Validators.required],
  });

  private readonly returnUrl =
    this.route.snapshot.queryParamMap.get('returnUrl') || '/home';

  selectClient(): void {
    this.isClient = true;
    this.isTrainer = false;
  }

  selectTrainer(): void {
    this.isClient = false;
    this.isTrainer = true;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.userStore.login(this.form.controls.name.value);
    void this.router.navigateByUrl(this.returnUrl);
  }
}
