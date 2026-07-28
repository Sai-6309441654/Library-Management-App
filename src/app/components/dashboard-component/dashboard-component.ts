import { Component,OnInit,inject,ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule,Router } from '@angular/router';
import { BookService } from '../../core/services/book-service';
import { ReservationService } from '../../core/services/reservation-service';
import { AuthService } from '../../core/services/auth-service';

@Component({
  selector: 'app-dashboard-component',
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.css',
})
export class DashboardComponent implements OnInit {
  books: any[] = [];
  role = '';
  username = '';
  
  private bookService = inject(BookService);
  private reservationService = inject(ReservationService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef); // 2. Inject ChangeDetectorRef
  ngOnInit() {
    this.role = this.authService.getRole();       // Resolves to 'USER' or 'ADMIN'
    this.username = this.authService.getUsername();
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getAllBooks().subscribe(
      {
      next: (data) =>
        {this.books = data
          this.cdr.detectChanges(); // 3. Force the UI to update immediately
        },
      error: () => alert('Error loading resource index catalogs.')
    });
  }

  requestReservation(bookId: number) {
    console.log(Number(localStorage.getItem('user-id')))
    const reservationPayload = {
      userid: this.authService.getUserId(), 
      bookid: bookId,
      issueDate: new Date().toISOString().split('T')[0],
      returnDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'ACTIVE'
    };

    this.reservationService.reserveBook(reservationPayload).subscribe({
      next: () => {
        alert('Reservation successfully tracked!');
        this.loadBooks();
      },
      error:()=>{
        alert('Book is already reserved by you or check the information once before you reserve')
      }
    });
  }
  
  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
