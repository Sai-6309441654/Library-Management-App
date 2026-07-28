import { Component, OnInit, inject,ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ReservationService } from '../../core/services/reservation-service';

@Component({
  selector: 'app-admin-reservations-component',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin-reservations-component.html',
  styleUrl: './admin-reservations-component.css',
})
export class AdminReservationsComponent implements OnInit {
  reservations: any[] = [];
  private reservationService = inject(ReservationService);
  private cdr = inject(ChangeDetectorRef); // 2. Inject ChangeDetectorRef

  

  ngOnInit() {
    this.loadAllReservations();
  }

  loadAllReservations() {
    this.reservationService.getAllReservations().subscribe({
      next: (data) => 
        {
          this.reservations = data
          this.cdr.detectChanges(); // 3. Force the UI to update immediately
        },
      error: (err) => alert('Could not load the Admin Book Reservations.')
    });
  }

  

  markAsReturned(reservation: any) {
    const updatedReservation = {
      ...reservation,
      status: 'RETURNED'
    };
    this.reservationService.updateReservation(reservation.id, updatedReservation).subscribe({
      next: () => {
        alert('Reservation marking as returned');
        this.loadAllReservations();
        this.cdr.detectChanges(); 
      },
      error: (err) => alert('Reservation is not logged.')
    });
  }
}
