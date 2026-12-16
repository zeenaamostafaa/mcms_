import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({ providedIn: 'root' })
export class AlertService {
  success(message: string) {
    Swal.fire({
      icon: 'success',
      title: 'Success',
      text: message,
      confirmButtonColor: '#0e1442'
    });
  }

  error(message: string) {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: message,
      confirmButtonColor: '#0e1442'
    });
  }

  async confirm(message: string, confirmText: string = 'Yes, delete it', confirmColor: string = '#a32d2d'): Promise<boolean> {
  const result = await Swal.fire({
    icon: 'warning',
    title: 'Are you sure?',
    text: message,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: 'Cancel',
    confirmButtonColor: confirmColor,
    cancelButtonColor: '#999'
  });
  return result.isConfirmed;
}}