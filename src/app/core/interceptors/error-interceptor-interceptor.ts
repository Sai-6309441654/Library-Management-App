import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
//import { NotificationService } from './notification.service'; // Your alert/toast service

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  //const notificationService = inject(NotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'An unexpected error occurred while processing your library request.';

      if (error.error instanceof ErrorEvent) {
        // Client-side / Network error
        errorMessage = `Network Error: ${error.error.message}`;
        console.error(errorMessage)
      } else {
        // Server-side response error
        switch (error.status) {
          case 400:
            errorMessage = error.error?.message || 'Invalid booking request parameters.';
            console.error(errorMessage)
            break;

          case 401:
            errorMessage = 'Session expired. Please log in again to manage your bookings.';
            console.error(errorMessage)
            router.navigate(['/login']);
            break;

          case 403:
            errorMessage = 'Access Denied||UnAuthorized,You do not have permission to access or modify this library resource.';
            console.error(errorMessage)
            break;

          case 404:
            errorMessage = error.error?.message || 'The requested book or reservation was not found.';
            console.error(errorMessage)
            break;

          case 409:
            // Domain-specific error for booking systems
            errorMessage = 'Booking Conflict: This slot or book is no longer available.';
            console.error(errorMessage)
            break;

          case 500:
            case 501:
              case 502:
                case 503:
            errorMessage = 'Internal Server Error||Library database error. Please try again later.';
            console.error(errorMessage)
            break;

          default:
            errorMessage = error.error?.message || `Server returned code ${error.status}`;
        }
      }

      // Display user-friendly notification
      //notificationService.showError(errorMessage);

      // Pass the error back to the caller if local handling is also required
      return throwError(() => new Error(errorMessage));
    })
  );
};