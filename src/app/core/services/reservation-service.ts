import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environment/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/reservations`;

  reserveBook(reservation: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/`, reservation);
  }

  getUserReservations(userid: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/${userid}`);
  }

  getAllReservations(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/`);
  }

  updateReservation(id: number, reservation: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, reservation);
  }
}
