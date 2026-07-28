import { Component,OnInit, inject,ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BookService } from '../../core/services/book-service';

@Component({
  selector: 'app-admin-books-component',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin-books-component.html',
  styleUrl: './admin-books-component.css',
})
export class AdminBooksComponent implements OnInit {
  books: any[] = [];
  editingBookId: number | null = null;
  currentBook = { title: '', author: '', isbn: '', available: true };

  private bookService = inject(BookService);
  private cdr = inject(ChangeDetectorRef); 
  ngOnInit() {
    this.refreshBookTable();
  }

  refreshBookTable() {
    this.bookService.getAllBooks().subscribe((data) => 
      {this.books = data; this.cdr.detectChanges(); 
    });
  }
  
  saveBook() {
    if (this.editingBookId) {
      this.bookService.updateBook(this.editingBookId, this.currentBook).subscribe(() => {
        this.resetForm();
        this.refreshBookTable();
      });
    } else {
      this.bookService.saveBook(this.currentBook).subscribe(() => {
        this.resetForm();
        this.refreshBookTable();
      });
    }
  }
  
  editBook(book: any) {
    this.editingBookId = book.id;
    this.currentBook = { ...book };
  }

  deleteBook(id: number) {
    if (confirm('Are you sure you want to remove this book asset?')) {
      this.bookService.deleteBook(id).subscribe(() => this.refreshBookTable());
    }
  }

  resetForm() {
    this.editingBookId = null;
    this.currentBook = { title: '', author: '', isbn: '', available: true };
  }
}
