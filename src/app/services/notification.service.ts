import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  constructor(private snackBar: MatSnackBar) {}

  success(message: string, duration = 3000) {
    this.snackBar.open(message, 'OK', {
      duration,
      panelClass: ['snack-center','snack-success'],
      horizontalPosition: 'center',
      verticalPosition: 'bottom'
    });
  }

  error(message: string, duration = 4000) {
    this.snackBar.open(message, 'OK', {
      duration,
      panelClass: ['snack-center','snack-error'],
      horizontalPosition: 'center',
      verticalPosition: 'bottom'
    });
  }

  info(message: string, duration = 3000) {
    this.snackBar.open(message, 'OK', {
      duration,
      panelClass: ['snack-center', 'snack-info'],
      horizontalPosition: 'center',
      verticalPosition: 'bottom'
    });
  }
}
