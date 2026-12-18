import { inject, Injectable } from '@angular/core';
import { IBookRepository } from './IBookRepository';
import { Book, NewBook } from '../core/books';
import { HttpClient } from '@angular/common/http';
import { AppSettings } from '../core/app-settings';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BookRepository implements IBookRepository {
  private httpClient = inject(HttpClient);
  private appSettings = inject(AppSettings);

  GetBook(id: string): Observable<Book> {
    return this.httpClient.get<Book>(`${this.appSettings.apiBaseUrl}/api/library/book/${id}`);
  }

  CreateBook(id: string, book: NewBook): Observable<Book> {
    return this.httpClient.post<Book>(
      `${this.appSettings.apiBaseUrl}/api/library/book/${id}`,
      book,
    );
  }
}
