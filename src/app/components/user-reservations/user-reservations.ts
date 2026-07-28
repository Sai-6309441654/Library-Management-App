import { Component,inject,ChangeDetectorRef } from '@angular/core';
import { ReservationService } from '../../core/services/reservation-service';
import { AuthService } from '../../core/services/auth-service';
import { CommonModule} from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-reservations',
  imports: [CommonModule,FormsModule],
  templateUrl: './user-reservations.html',
  styleUrl: './user-reservations.css',
})
export class UserReservations 
{
    reservations: any[] = [];
  private reservationService = inject(ReservationService);
  private authservice=inject(AuthService)
  private cdr = inject(ChangeDetectorRef); // 2. Inject ChangeDetectorRef
  
  ngOnInit() {
    this.loadUserReservations();
  }

  loadUserReservations() 
  {
    this.reservationService.getUserReservations(this.authservice.getUserId()).subscribe({
      next: (data) => 
        {this.reservations = data
          this.cdr.detectChanges(); // 3. Force the UI to update immediately
        },
      error: (err) => alert('Could not load user  reservatons.')
    });
  }

  /*markAsReturned(reservation: any) {
    const updatedReservation = {
      ...reservation,
      status: 'RETURNED'
    };
    
    this.reservationService.updateReservation(reservation.id, updatedReservation).subscribe({
      next: () => {
        alert('Asset logged back into main stock distribution.');
        this.loadUserReservations();
      },
      error: (err) => alert('Error executing return state transition updates.')
    });
  }*/
}
