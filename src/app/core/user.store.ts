import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UserStore {
  readonly isAuth = signal(false);
  readonly displayName = signal('Маргарита Ветлицкая');

  getIsAuth(): boolean {
    return this.isAuth();
  }

  login(name?: string): void {
    if (name) {
      this.displayName.set(name);
    }
    this.isAuth.set(true);
  }

  logout(): void {
    this.isAuth.set(false);
  }
}
