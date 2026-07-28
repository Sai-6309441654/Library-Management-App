import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environment/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/books`;

  getAllBooks(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/`);
  }

  getBookById(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }

  saveBook(book: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/`, book);
  }

  updateBook(id: number, book: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, book);
  }

  deleteBook(id: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/${id}`, { responseType: 'text' });
  }
}
